"use client";

import Link from "next/link";
import {
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { takeRfqBrief } from "@/lib/rfq-brief";
import { RfqProductImage, type RfqPreviews } from "@/components/rfq/RfqProductImage";
import { useRfqList } from "@/components/rfq/useRfqList";
import { trackAnalyticsEvent } from "@/lib/analytics-events";
import { getCatalogAnalyticsPath } from "@/lib/analytics-links";
import { siteConfig } from "@/lib/content/site";
import {
  buildRfqProductRequirements,
  clearRfqList,
  getRfqListItemKey,
  readRfqList,
  readRfqListSnapshot,
  removeRfqListItem,
  rfqLineItemFieldLimits,
  type RfqListItem,
  updateRfqListItem,
} from "@/lib/rfq-list";
import {
  sanitizeSourceAttribution,
  sanitizeSourcePath,
  sourceAttributionFields,
  sourceAttributionStorageKey,
  type SourceAttribution,
} from "@/lib/source-attribution";
import {
  rfqAllowedFileExtensions,
  rfqAttachmentCountError,
  rfqFieldLimits,
  type RfqTextValues,
  validateRfqFiles,
  validateRfqTextValues,
} from "@/lib/rfq-constraints";
import {
  getRfqSubmissionFailureMessage,
  isRfqSubmissionAbortError,
  runRfqRequestWithDeadline,
  rfqSubmissionTimeoutSeconds,
} from "@/lib/rfq-client";
import {
  createRfqReferenceFromSubmissionToken,
  getOrCreateRfqSubmissionAttempt,
  type RfqSubmissionAttempt,
} from "@/lib/rfq-idempotency";
import {
  isEquipmentRfq,
  buildRfqQuotationReadiness,
  hasUnlistedCatalogSku,
  selectedLinePlan,
} from "@/lib/rfq-qualification";
import { applyRfqQuickTemplate } from "@/lib/rfq-quick-template";

type RfqFormValues = RfqTextValues;

type FormErrorKey = keyof RfqFormValues | "attachments" | "submission";
type FormErrors = Partial<Record<FormErrorKey, string>>;

type RfqResponse = {
  ok: boolean;
  stored?: boolean;
  backendConfigured?: boolean;
  storageDeliveryComplete?: boolean;
  attachmentsStored?: boolean;
  storageAttachmentCount?: number;
  emailConfigured?: boolean;
  emailProviderAccepted?: boolean;
  buyerConfirmationProviderAccepted?: boolean;
  // Legacy response aliases; these indicate provider acceptance, not inbox placement.
  emailDelivered?: boolean;
  emailRecipient?: string;
  emailAttachmentCount?: number;
  buyerConfirmationDelivered?: boolean;
  reference?: string;
  message?: string;
  errors?: FormErrors;
};

type RfqSubmissionSnapshot = {
  values: RfqFormValues;
  productRequirements: string;
  quantity: string;
  attachmentSummary: string;
};

const initialValues: RfqFormValues = {
  name: "",
  company: "",
  email: "",
  whatsapp: "",
  country: "",
  productRequirements: "",
  quantity: "",
  message: "",
};

const rfqQuickTemplates = [
  {
    title: "Mixed consumables list",
    description: "For distributors buying several welding torch consumables together.",
    productRequirements:
      "Mixed welding consumables inquiry: MIG/MAG torch parts, TIG torch parts, plasma cutting consumables or welding accessories. Add the exact items and variants needed.",
    quantity: "",
    message:
      "Please quote available items, MOQ, lead time, export packing options and shipment from Tianjin Port.",
  },
  {
    title: "OEM packaging request",
    description: "For private label, logo or carton design discussion.",
    productRequirements:
      "OEM welding product inquiry. Add the product list and requested logo, label, carton or private-label details.",
    quantity: "",
    message:
      "Please confirm OEM packaging options, MOQ policy, lead time and what artwork files are required.",
  },
  {
    title: "Replacement part check",
    description: "For matching by drawing, current part or model reference.",
    productRequirements:
      "Replacement welding part inquiry. Add the existing assembly and the component that needs replacement.",
    quantity: "",
    message:
      "Please review fit, material, size and packaging details after the reference information is provided.",
  },
  {
    title: "Machine and accessory inquiry",
    description: "For welding machines, cutting machines and workshop accessories.",
    productRequirements:
      "Welding machine, cutting machine or welding accessory inquiry. Add the required process, application and exact item needed.",
    quantity: "",
    message:
      "Please confirm available models, accessory scope, packing, payment terms and delivery options.",
  },
] as const;

const clientRequiredFields: Array<keyof RfqFormValues> = ["name", "company", "email", "country"];

function focusFirstInvalidField(nextErrors: FormErrors) {
  const firstField = (Object.keys(nextErrors) as FormErrorKey[]).find(
    (field) => field !== "submission",
  );

  if (!firstField) {
    return;
  }

  window.requestAnimationFrame(() => {
    const field = document.getElementById(firstField);

    if (!field) {
      return;
    }

    field.focus({ preventScroll: true });
    field.scrollIntoView({ block: "center", inline: "nearest" });
  });
}

function createFileSummary(files: File[]) {
  if (files.length === 0) {
    return "No attachment selected";
  }

  return files.map((file) => file.name).join(", ");
}

function getStoredSourceAttribution(): SourceAttribution {
  try {
    const rawValue = window.sessionStorage.getItem(sourceAttributionStorageKey);
    const parsedValue = rawValue ? (JSON.parse(rawValue) as Partial<SourceAttribution>) : {};

    return sanitizeSourceAttribution(parsedValue);
  } catch {
    return sanitizeSourceAttribution(null);
  }
}

type RfqFormProps = {
  briefId?: string;
  fromCatalogSearch?: boolean;
  initialProduct?: string;
  initialQuantity?: string;
  productPreviews: RfqPreviews;
  productReference?: { title: string; sku: string };
  formPlacement?: "rfq_page" | "distributor_landing" | "contact_page";
};

export function RfqForm({
  briefId,
  fromCatalogSearch = false,
  initialProduct = "",
  initialQuantity = "",
  productPreviews,
  productReference: catalogReference,
  formPlacement = "rfq_page",
}: RfqFormProps) {
  const [values, setValues] = useState<RfqFormValues>({
    ...initialValues,
    productRequirements: initialProduct,
    quantity: initialQuantity,
  });
  const [website, setWebsite] = useState("");
  const [startedAt] = useState(() => Date.now());
  const lastBrief = useRef<string | undefined>(undefined);
  const [briefStatus, setBriefStatus] = useState<"loaded" | "missing" | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);
  const [attachments, setAttachments] = useState<File[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [listMutationError, setListMutationError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<RfqResponse | null>(null);
  const submittedEmailProviderAccepted =
    submissionResult?.emailProviderAccepted ?? submissionResult?.emailDelivered ?? false;
  const submittedBuyerConfirmationProviderAccepted =
    submissionResult?.buyerConfirmationProviderAccepted ??
    submissionResult?.buyerConfirmationDelivered ??
    false;
  const [attemptReference, setAttemptReference] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState<RfqSubmissionSnapshot | null>(null);
  const [attemptSnapshot, setAttemptSnapshot] = useState<RfqSubmissionSnapshot | null>(null);
  const submissionAttemptRef = useRef<RfqSubmissionAttempt | null>(null);
  const formStartTrackedRef = useRef(false);
  const savedProducts = useRfqList();
  const [includeSavedProducts, setIncludeSavedProducts] = useState(!fromCatalogSearch);
  const selectedProducts = useMemo(
    () => (includeSavedProducts ? savedProducts : []),
    [includeSavedProducts, savedProducts],
  );
  const [productLine, skuLine] = values.productRequirements.split(/\r?\n/, 2);
  const productReference =
    catalogReference &&
    productLine === `Product: ${catalogReference.title}` &&
    skuLine === `SKU: ${catalogReference.sku}`
      ? catalogReference
      : undefined;
  // Keep the entry path stable when a buyer edits the request or changes saved items.
  const catalogPath = getCatalogAnalyticsPath(fromCatalogSearch, initialProduct);
  const hasSearchRequirement = fromCatalogSearch && Boolean(values.productRequirements.trim());
  const needsCatalogQuantity =
    selectedProducts.length > 0 &&
    (hasSearchRequirement ||
      hasUnlistedCatalogSku(
        values.productRequirements,
        selectedProducts.map((item) => item.sku),
      ));
  const equipment = isEquipmentRfq(values.productRequirements);
  const hasCompleteLineItemQuantities =
    !equipment &&
    selectedProducts.length > 0 &&
    !needsCatalogQuantity &&
    selectedProducts.every((item) => Boolean(item.requestedQuantity?.trim()));
  const quantity = values.quantity.trim();
  const quantityForSubmission =
    hasSearchRequirement && quantity === selectedLinePlan
      ? ""
      : quantity || (hasCompleteLineItemQuantities ? selectedLinePlan : "");
  const productRequirementsForSubmission = useMemo(
    () => buildRfqProductRequirements(selectedProducts, values.productRequirements),
    [selectedProducts, values.productRequirements],
  );
  const quotationReadiness = useMemo(
    () =>
      buildRfqQuotationReadiness(
        {
          country: values.country,
          quantity: quantityForSubmission,
          productRequirements: productRequirementsForSubmission,
          message: values.message,
        },
        attachments.map((file) => ({ name: file.name })),
      ),
    [
      attachments,
      productRequirementsForSubmission,
      quantityForSubmission,
      values.country,
      values.message,
    ],
  );

  const fileSummary = useMemo(() => createFileSummary(attachments), [attachments]);

  useEffect(() => {
    if (briefId && lastBrief.current !== briefId) {
      lastBrief.current = briefId;
      const draft = takeRfqBrief(briefId);
      if (draft) {
        setValues((current) => ({
          ...current,
          productRequirements: draft.productRequirements,
          quantity: draft.quantity,
          country: draft.country ?? current.country,
        }));
      } else {
        // Never substitute unrelated saved parts for an expired or copied brief.
        setIncludeSavedProducts(false);
      }
      setBriefStatus(draft ? "loaded" : "missing");
    }
    setIsInteractive(true);
  }, [briefId]);

  useEffect(() => {
    if (selectedProducts.length === 0) {
      return;
    }

    setErrors((currentErrors) => {
      if (!currentErrors.productRequirements) {
        return currentErrors;
      }

      return {
        ...currentErrors,
        productRequirements: undefined,
      };
    });
  }, [selectedProducts.length]);

  function trackRfqFormStart(
    interactionType:
      | "field_focus"
      | "field_change"
      | "file_selection"
      | "line_item_change"
      | "quick_template"
      | "submit_attempt",
  ) {
    if (formStartTrackedRef.current) {
      return;
    }

    const tracked = trackAnalyticsEvent("rfq_form_start", {
      interaction_type: interactionType,
      form_entry:
        selectedProducts.length > 0
          ? "selected_products"
          : initialProduct.trim() || briefStatus === "loaded"
            ? "prefilled_requirement"
            : "blank_form",
      selected_product_count: selectedProducts.length,
      form_placement: formPlacement,
      catalog_path: catalogPath,
    });

    if (tracked) {
      formStartTrackedRef.current = true;
    }
  }

  function handleFormFocus(event: FocusEvent<HTMLFormElement>) {
    const target = event.target;

    if (
      !(target instanceof HTMLElement) ||
      !target.matches('input:not([name="website"]), textarea, select')
    ) {
      return;
    }

    trackRfqFormStart("field_focus");
  }

  function updateValue(field: keyof RfqFormValues, value: string) {
    trackRfqFormStart("field_change");
    setValues((currentValues) => ({
      ...currentValues,
      [field]: value,
    }));
    setErrors((currentErrors) => ({
      ...currentErrors,
      [field]: undefined,
      ...(field === "productRequirements" ? { quantity: undefined } : {}),
      submission: undefined,
    }));
    setAttemptReference("");
  }

  function applyQuickTemplate(template: (typeof rfqQuickTemplates)[number]) {
    trackRfqFormStart("quick_template");
    const nextValues = applyRfqQuickTemplate(values, template);
    if (nextValues === values) {
      return;
    }
    if (
      buildRfqProductRequirements(selectedProducts, nextValues.productRequirements).length >
      rfqFieldLimits.productRequirements
    ) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        productRequirements:
          "This starter would exceed the product requirements limit. Shorten the draft before adding it.",
      }));
      focusFirstInvalidField({ productRequirements: "Starter too long." });
      return;
    }
    setValues(nextValues);
    setErrors((currentErrors) => ({
      ...currentErrors,
      productRequirements: undefined,
      quantity: undefined,
      message: undefined,
      submission: undefined,
    }));
    setAttemptReference("");
  }

  function validateForm() {
    const requiredFields = hasCompleteLineItemQuantities
      ? clientRequiredFields
      : [...clientRequiredFields, "quantity" as const];
    const nextErrors: FormErrors = validateRfqTextValues(
      {
        ...values,
        quantity: quantityForSubmission,
      },
      requiredFields,
    );

    if (hasSearchRequirement && !quantityForSubmission) {
      nextErrors.quantity = "Enter a quantity or order plan for the searched item.";
    }

    if (selectedProducts.length === 0 && !values.productRequirements.trim()) {
      nextErrors.productRequirements =
        "Add at least one product to your RFQ list or describe the products you need.";
    }

    if (productRequirementsForSubmission.length > rfqFieldLimits.productRequirements) {
      nextErrors.productRequirements =
        "The combined product list and requirements are too long. Remove a few items or attach the full list as a CSV, Excel or PDF file.";
    }

    const fileError = validateRfqFiles(attachments);

    if (fileError) {
      nextErrors.attachments = fileError;
    }

    setErrors(nextErrors);
    focusFirstInvalidField(nextErrors);
    return nextErrors;
  }

  function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    trackRfqFormStart("file_selection");
    const selectedFiles = Array.from(event.target.files ?? []);
    setAttachments(selectedFiles);
    setErrors((currentErrors) => ({
      ...currentErrors,
      attachments: undefined,
      submission: undefined,
    }));
    setAttemptReference("");
  }

  function handleRemoveSelectedProduct(item: RfqListItem) {
    removeRfqListItem(item);
    const saved = readRfqListSnapshot();
    if (
      !saved.readable ||
      saved.items.some((currentItem) => getRfqListItemKey(currentItem) === getRfqListItemKey(item))
    ) {
      setListMutationError(
        `Could not remove ${item.name} from your RFQ list. Contact sales by email or WhatsApp for help.`,
      );
      return;
    }
    setListMutationError("");
    setErrors((currentErrors) => ({
      ...currentErrors,
      productRequirements: undefined,
      submission: undefined,
    }));
    setAttemptReference("");
    trackAnalyticsEvent("rfq_list_remove", {
      item_name: item.name,
      item_sku: item.sku,
      location: "rfq_form",
    });
  }

  function handleLineItemChange(
    item: RfqListItem,
    field: "requestedQuantity" | "buyerReference",
    value: string,
  ) {
    trackRfqFormStart("line_item_change");
    updateRfqListItem(item, { [field]: value });
    setErrors((currentErrors) => ({
      ...currentErrors,
      quantity: undefined,
      submission: undefined,
    }));
    setAttemptReference("");
  }

  function handleClearSelectedProducts() {
    clearRfqList();
    const saved = readRfqListSnapshot();
    if (!saved.readable || saved.items.length > 0) {
      setListMutationError(
        "Could not clear your RFQ list. Contact sales by email or WhatsApp for help.",
      );
      return;
    }
    setListMutationError("");
    setErrors((currentErrors) => ({
      ...currentErrors,
      productRequirements: undefined,
      submission: undefined,
    }));
    setAttemptReference("");
    trackAnalyticsEvent("rfq_list_clear", {
      item_count: selectedProducts.length,
      location: "rfq_form",
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    trackRfqFormStart("submit_attempt");

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      trackAnalyticsEvent("rfq_validation_error", {
        error_count: Object.keys(validationErrors).length,
        attachment_count: attachments.length,
        selected_product_count: selectedProducts.length,
        form_placement: formPlacement,
        catalog_path: catalogPath,
      });
      return;
    }

    const productRequirements = productRequirementsForSubmission;
    const submittedProducts = selectedProducts.map((item) => ({ ...item }));
    const submissionSnapshot: RfqSubmissionSnapshot = {
      values: { ...values },
      productRequirements,
      quantity: quantityForSubmission,
      attachmentSummary: fileSummary,
    };

    setIsSubmitting(true);
    let requestStarted = false;
    let preparedReference = "";
    let responseReference = "";

    try {
      setErrors((currentErrors) => ({
        ...currentErrors,
        submission: undefined,
      }));
      setAttemptReference("");
      trackAnalyticsEvent("rfq_submit_start", {
        attachment_count: attachments.length,
        selected_product_count: selectedProducts.length,
        has_additional_requirements: Boolean(values.productRequirements.trim()),
        quotation_readiness: quotationReadiness.status,
        confirmed_signal_count: quotationReadiness.confirmedSignals.length,
        form_placement: formPlacement,
        catalog_path: catalogPath,
      });

      const formData = new FormData();
      const sourceAttribution = getStoredSourceAttribution();
      const sourcePath = sanitizeSourcePath(window.location.pathname, "/rfq");
      const submissionFingerprint = JSON.stringify({
        values: {
          ...values,
          productRequirements,
          quantity: quantityForSubmission,
        },
        sourcePath,
        sourceAttribution,
        attachments: attachments.map((file) => ({
          name: file.name,
          size: file.size,
          type: file.type,
          lastModified: file.lastModified,
        })),
      });
      const submissionAttempt = getOrCreateRfqSubmissionAttempt(
        submissionAttemptRef.current,
        submissionFingerprint,
      );
      submissionAttemptRef.current = submissionAttempt;
      preparedReference = createRfqReferenceFromSubmissionToken(submissionAttempt.token) ?? "";
      setAttemptSnapshot(submissionSnapshot);
      setAttemptReference(preparedReference);

      formData.append("submissionToken", submissionAttempt.token);
      formData.append("name", values.name);
      formData.append("company", values.company);
      formData.append("email", values.email);
      formData.append("whatsapp", values.whatsapp);
      formData.append("country", values.country);
      formData.append("productRequirements", productRequirements);
      formData.append("quantity", quantityForSubmission);
      formData.append("message", values.message);
      formData.append("website", website);
      formData.append("startedAt", String(startedAt));
      formData.append("sourcePath", sourcePath);

      for (const field of sourceAttributionFields) {
        formData.append(field, sourceAttribution[field]);
      }

      for (const file of attachments) {
        formData.append("attachments", file);
      }

      requestStarted = true;
      const { response, result } = await runRfqRequestWithDeadline(async (signal) => {
        const response = await fetch("/api/rfq", {
          method: "POST",
          body: formData,
          signal,
        });
        responseReference = response.headers.get("X-RFQ-Reference") ?? "";
        const result = (await response.json()) as RfqResponse;
        return { response, result };
      });

      if (!response.ok || !result.ok) {
        const responseErrors =
          result.errors ??
          ({
            submission:
              result.message ??
              "Automated RFQ delivery is unavailable. Please use email or WhatsApp.",
          } satisfies FormErrors);

        setAttemptReference(result.reference || responseReference || preparedReference);
        setErrors(responseErrors);
        focusFirstInvalidField(responseErrors);
        trackAnalyticsEvent("rfq_submit_error", {
          failure_stage: "server_response",
          http_status: response.status,
          server_validation_error: Boolean(result.errors),
          attachment_count: attachments.length,
          selected_product_count: selectedProducts.length,
          form_placement: formPlacement,
          catalog_path: catalogPath,
        });
        return;
      }

      const analyticsItems = submittedProducts.map((item) => ({
        item_id: item.sku,
        item_name: item.name,
        item_brand: "ArcFort Weld",
        item_category: item.category,
      }));

      setSubmittedSummary(submissionSnapshot);
      setSubmissionResult(result);
      setIsSubmitted(true);
      // Preserve newer shortlist work from another page or tab while this request was pending.
      if (
        submittedProducts.length > 0 &&
        JSON.stringify(readRfqList()) === JSON.stringify(submittedProducts)
      ) {
        clearRfqList();
      }
      const emailProviderAccepted = Boolean(result.emailProviderAccepted ?? result.emailDelivered);
      const buyerConfirmationProviderAccepted = Boolean(
        result.buyerConfirmationProviderAccepted ?? result.buyerConfirmationDelivered,
      );
      trackAnalyticsEvent("rfq_submit_success", {
        email_provider_accepted: emailProviderAccepted,
        buyer_confirmation_provider_accepted: buyerConfirmationProviderAccepted,
        attachment_count: result.emailAttachmentCount ?? 0,
        selected_product_count: selectedProducts.length,
        backend_configured: Boolean(result.backendConfigured),
        stored: Boolean(result.stored),
        storage_delivery_complete: Boolean(result.storageDeliveryComplete),
        attachments_stored: Boolean(result.attachmentsStored),
        delivery_channel:
          emailProviderAccepted && result.stored
            ? "email_and_storage"
            : emailProviderAccepted
              ? "email"
              : "storage",
        quotation_readiness: quotationReadiness.status,
        confirmed_signal_count: quotationReadiness.confirmedSignals.length,
        form_placement: formPlacement,
        catalog_path: catalogPath,
      });
      trackAnalyticsEvent("generate_lead", {
        lead_source: selectedProducts.length > 0 ? "rfq_shortlist" : "rfq_form",
        quotation_readiness: quotationReadiness.status,
        form_placement: formPlacement,
        catalog_path: catalogPath,
        items: analyticsItems.length > 0 ? analyticsItems : undefined,
      });
    } catch (error) {
      const timedOut = isRfqSubmissionAbortError(error);

      setAttemptReference(requestStarted ? responseReference || preparedReference : "");
      setErrors({
        submission: getRfqSubmissionFailureMessage(error, requestStarted),
      });
      trackAnalyticsEvent("rfq_submit_error", {
        failure_stage: !requestStarted
          ? "preparation"
          : timedOut
            ? "request_timeout"
            : "network_or_parse",
        timeout_seconds: requestStarted && timedOut ? rfqSubmissionTimeoutSeconds : undefined,
        attachment_count: attachments.length,
        selected_product_count: selectedProducts.length,
        form_placement: formPlacement,
        catalog_path: catalogPath,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const fallbackValues = attemptReference && attemptSnapshot ? attemptSnapshot.values : values;
  const fallbackQuantity =
    attemptReference && attemptSnapshot ? attemptSnapshot.quantity : quantityForSubmission;
  const fallbackRequirements =
    attemptReference && attemptSnapshot
      ? attemptSnapshot.productRequirements
      : productRequirementsForSubmission;
  const fallbackMessage = [
    ...(attemptReference
      ? [`RFQ attempt reference (delivery unconfirmed): ${attemptReference}`, ""]
      : []),
    `Name: ${fallbackValues.name || "Not provided"}`,
    `Company: ${fallbackValues.company || "Not provided"}`,
    `Email: ${fallbackValues.email || "Not provided"}`,
    `WhatsApp: ${fallbackValues.whatsapp || "Not provided"}`,
    `Country: ${fallbackValues.country || "Not provided"}`,
    `Quantity: ${fallbackQuantity || "Not provided"}`,
    "",
    "Product Requirements:",
    fallbackRequirements || "Not provided",
    "",
    "Message:",
    fallbackValues.message.trim() || "No additional message.",
  ].join("\n");

  if (isSubmitted && submittedSummary) {
    return (
      <div className="min-w-0 border border-slate-200 bg-white p-5 shadow-sm [overflow-wrap:anywhere] sm:p-8">
        <div className="border-l-4 border-arc-signal bg-arc-frost p-5">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-arc-blue">
            Inquiry Submitted
          </p>
          <h2 className="mt-3 font-display text-3xl font-black text-arc-midnight">
            Thank you for your inquiry.
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">
            Your inquiry was submitted through the website. Please save the RFQ reference below for
            any follow-up.
          </p>
          {submissionResult?.reference ? (
            <p className="mt-3 text-sm font-bold text-arc-midnight">
              RFQ Reference: {submissionResult.reference}
            </p>
          ) : null}
          <p className="mt-3 text-sm leading-6 text-slate-700">
            For an update, quote your RFQ reference when contacting us by{" "}
            <a className="font-bold underline underline-offset-2" href={siteConfig.emailHref}>
              email
            </a>{" "}
            or{" "}
            <a
              className="font-bold underline underline-offset-2"
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            .
          </p>
          {submittedEmailProviderAccepted && submissionResult?.emailAttachmentCount ? (
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Attachments submitted for review: {submissionResult.emailAttachmentCount}
            </p>
          ) : null}
          {!submittedEmailProviderAccepted &&
          submissionResult?.attachmentsStored &&
          submissionResult.storageAttachmentCount ? (
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Attachments stored with this inquiry: {submissionResult.storageAttachmentCount}
            </p>
          ) : null}
          {submittedBuyerConfirmationProviderAccepted ? (
            <p className="mt-2 text-sm leading-6 text-slate-700">
              A confirmation email was requested for {submittedSummary.values.email}. If it does not
              arrive, use your RFQ reference when contacting us.
            </p>
          ) : null}
        </div>
        <div className="mt-6 grid gap-4 text-sm text-slate-700">
          <p>
            <span className="font-bold text-arc-midnight">Company:</span>{" "}
            {submittedSummary.values.company}
          </p>
          <p>
            <span className="font-bold text-arc-midnight">Email:</span>{" "}
            {submittedSummary.values.email}
          </p>
          <div className="grid gap-4 sm:grid-cols-2" data-rfq-submitted-details>
            <p>
              <span className="font-bold text-arc-midnight">Country:</span>{" "}
              {submittedSummary.values.country}
            </p>
            <p>
              <span className="font-bold text-arc-midnight">
                {isEquipmentRfq(submittedSummary.productRequirements)
                  ? "Machines or systems:"
                  : "Quantity or order plan:"}
              </span>{" "}
              {submittedSummary.quantity}
            </p>
          </div>
          <div>
            <span className="font-bold text-arc-midnight">Products:</span>
            <p className="mt-1 whitespace-pre-line leading-6">
              {submittedSummary.productRequirements}
            </p>
          </div>
          <p>
            <span className="font-bold text-arc-midnight">Attachments:</span>{" "}
            {submittedSummary.attachmentSummary}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setValues({
              ...initialValues,
              productRequirements: initialProduct,
            });
            if (fromCatalogSearch) setIncludeSavedProducts(false);
            setAttachments([]);
            setErrors({});
            setSubmissionResult(null);
            setAttemptReference("");
            setAttemptSnapshot(null);
            setSubmittedSummary(null);
            submissionAttemptRef.current = null;
            setBriefStatus(null);
            setIsSubmitted(false);
          }}
          className="button-base button-primary mt-6"
        >
          Submit Another RFQ
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocusCapture={handleFormFocus}
      noValidate
      aria-busy={isSubmitting}
      data-rfq-form-placement={formPlacement}
      className="border border-slate-200 bg-white p-4 sm:p-6 lg:p-8"
    >
      {productReference ? (
        <div
          data-rfq-product-reference
          className="mb-2 flex items-center gap-3 border-b border-arc-line pb-3 text-sm leading-6 text-arc-midnight sm:gap-4"
        >
          <RfqProductImage
            preview={productPreviews.find(
              (image) =>
                image.sku === productReference.sku && image.name === productReference.title,
            )}
          />
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-600">
              Product reference from catalog
            </p>
            <p className="mt-1 flex flex-wrap gap-x-3">
              <strong className="break-words">{productReference.title}</strong>
              <span className="break-words text-slate-600">SKU: {productReference.sku}</span>
            </p>
          </div>
        </div>
      ) : null}
      {briefStatus && (
        <p
          role="status"
          data-rfq-brief={briefStatus}
          className="mb-3 border-l-4 border-arc-blue bg-arc-frost px-4 py-3 text-sm leading-6 text-arc-midnight"
        >
          {briefStatus === "loaded"
            ? "Your brief is ready to review. It stays in this tab and will be lost if you reload."
            : "This link contains no saved brief. Return to the builder or enter your requirements below."}
        </p>
      )}
      <div id="rfq-load-status" role="status" className="mb-2 text-sm text-slate-600">
        <p className="sr-only">
          {isInteractive ? "Inquiry form ready." : "Preparing the inquiry form."}
        </p>
        <p className="flex flex-wrap items-center gap-x-1 leading-6">
          {isInteractive ? "Need help? " : "Preparing form… "}
          <a
            className="inline-flex min-h-11 min-w-11 items-center justify-center font-bold text-arc-blue underline underline-offset-2"
            href={siteConfig.emailHref}
          >
            email
          </a>{" "}
          or{" "}
          <a
            className="inline-flex min-h-11 items-center justify-center font-bold text-arc-blue underline underline-offset-2"
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          .
        </p>
        <noscript>
          <p className="mt-2 leading-6">
            If the fields do not become available, use the email or WhatsApp links above.
          </p>
        </noscript>
      </div>
      <fieldset disabled={!isInteractive || isSubmitting} className="m-0 min-w-0 border-0 p-0">
        <label className="sr-only" htmlFor="website">
          Website
        </label>
        <input
          id="website"
          name="website"
          type="text"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          autoComplete="off"
          tabIndex={-1}
          className="hidden"
          aria-hidden="true"
        />
        {errors.submission ? (
          <div
            role="alert"
            aria-live="assertive"
            className="mb-6 border-l-4 border-red-700 bg-red-50 p-4 text-sm text-red-950"
          >
            <p className="font-black">Automated delivery needs your attention.</p>
            <p className="mt-2 leading-6">{errors.submission}</p>
            {attemptReference ? (
              <p className="mt-2 font-bold">
                RFQ attempt reference: {attemptReference}. Delivery is not confirmed.
              </p>
            ) : null}
            <label htmlFor="rfq-fallback-details" className="mt-3 block font-bold">
              Copy these details into your email or WhatsApp message. Add attachments again if
              needed.
            </label>
            <textarea
              id="rfq-fallback-details"
              readOnly
              value={fallbackMessage}
              rows={8}
              onFocus={(event) => event.currentTarget.select()}
              className="mt-2 w-full border-red-300 bg-white p-3 text-sm leading-6 text-slate-900"
            />
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <a
                href={siteConfig.emailHref}
                className="inline-flex min-h-11 items-center justify-center border border-red-300 bg-white px-4 font-bold transition hover:border-red-700"
              >
                Email {siteConfig.email}
              </a>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center border border-red-300 bg-white px-4 font-bold transition hover:border-red-700"
              >
                WhatsApp {siteConfig.whatsapp}
              </a>
            </div>
          </div>
        ) : null}
        {attemptReference && !isSubmitting && !errors.submission ? (
          <p
            role="status"
            className="mb-6 border-l-4 border-red-700 bg-red-50 p-4 text-sm text-red-950"
          >
            RFQ attempt reference: <strong>{attemptReference}</strong>. Delivery is not confirmed;
            correct the highlighted fields before any further action.
          </p>
        ) : null}
        <section
          id="selected-products"
          hidden={Boolean(productReference) && savedProducts.length === 0 && !listMutationError}
          className={`scroll-mt-32 ${savedProducts.length > 0 ? "mb-4 border border-arc-midnight bg-arc-midnight p-3 text-white sm:p-4" : "mb-2 border-b border-arc-line pb-2 text-arc-midnight"}`}
          aria-labelledby="selected-products-title"
        >
          <div
            className={
              savedProducts.length > 0
                ? "flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"
                : "sr-only"
            }
          >
            <div>
              <div className="flex items-center gap-3">
                <h2
                  id="selected-products-title"
                  className="font-display text-lg font-black text-inherit sm:text-xl"
                >
                  {savedProducts.length > 0 && !includeSavedProducts
                    ? "Saved Products"
                    : "Selected Products"}
                </h2>
                <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-sm bg-arc-midnight px-2 text-xs font-bold text-white">
                  {savedProducts.length}
                </span>
              </div>
              {savedProducts.length > 0 &&
              (fromCatalogSearch ||
                catalogReference ||
                briefId ||
                equipment ||
                !includeSavedProducts) ? (
                <>
                  <label className="mt-1 flex min-h-11 cursor-pointer items-center gap-3 text-sm font-bold">
                    <input
                      type="checkbox"
                      id="include-saved-products"
                      className="size-5 shrink-0 accent-arc-signal"
                      checked={includeSavedProducts}
                      onChange={(event) => {
                        setIncludeSavedProducts(event.target.checked);
                        setErrors((current) => ({
                          ...current,
                          quantity: undefined,
                          productRequirements: undefined,
                          submission: undefined,
                        }));
                        setListMutationError("");
                        setAttemptReference("");
                      }}
                    />
                    Include my saved list in this inquiry
                  </label>
                  <p className="text-sm leading-6 text-slate-200">
                    {!includeSavedProducts
                      ? "Your list stays saved for later. Only the details in the form will be sent."
                      : needsCatalogQuantity
                        ? "This quote includes your list and the additional part. Enter a quantity or order plan for that part below."
                        : "Your saved items and the details in the form will be sent together."}
                  </p>
                </>
              ) : selectedProducts.length > 0 ? (
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                  Build one inquiry from several product pages. Add quantity and a model, size or
                  drawing reference for each line when available. We include the SKU and category
                  automatically.
                </p>
              ) : null}
            </div>
            {selectedProducts.length > 0 ? (
              <button
                type="button"
                onClick={handleClearSelectedProducts}
                className="min-h-10 self-start border border-white/30 px-3 text-xs font-bold uppercase tracking-[0.1em] text-white transition hover:border-arc-signal-light hover:text-arc-signal-light"
              >
                Clear List
              </button>
            ) : null}
          </div>

          {listMutationError ? (
            <p
              role="status"
              className={`mt-3 text-sm font-semibold ${selectedProducts.length > 0 ? "text-amber-200" : "text-red-700"}`}
            >
              {listMutationError}
            </p>
          ) : null}
          {selectedProducts.length > 0 ? (
            <div className="mt-5 divide-y divide-white/15 border-y border-white/15">
              {selectedProducts.map((item) => (
                <div
                  key={`${item.categorySlug}/${item.slug}`}
                  className="grid gap-4 py-5 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)_auto] sm:items-end"
                >
                  <div className="flex min-w-0 items-center gap-3 sm:col-span-3 sm:gap-4">
                    <RfqProductImage
                      dark
                      preview={productPreviews.find(
                        (image) =>
                          image.sku === item.sku &&
                          image.name === item.name &&
                          image.categorySlug === item.categorySlug &&
                          image.slug === item.slug,
                      )}
                    />
                    <div className="min-w-0">
                      <Link
                        href={`/products/${item.categorySlug}/${item.slug}`}
                        className="break-words font-bold text-white transition hover:text-arc-signal-light"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 break-words text-xs leading-5 text-slate-300">
                        SKU: {item.sku} | {item.category}
                      </p>
                    </div>
                  </div>
                  <label
                    htmlFor={`line-quantity-${item.categorySlug}-${item.slug}`}
                    className="block min-w-0"
                  >
                    <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-300">
                      Quantity / Unit
                    </span>
                    <input
                      id={`line-quantity-${item.categorySlug}-${item.slug}`}
                      type="text"
                      value={item.requestedQuantity ?? ""}
                      maxLength={rfqLineItemFieldLimits.requestedQuantity}
                      placeholder="e.g. 500 pcs"
                      onChange={(event) =>
                        handleLineItemChange(item, "requestedQuantity", event.target.value)
                      }
                      className="mt-2 min-h-11 w-full border-white/20 bg-white/10 text-sm text-white placeholder:text-slate-400 focus:border-arc-signal focus:ring-arc-signal"
                    />
                  </label>
                  <label
                    htmlFor={`line-reference-${item.categorySlug}-${item.slug}`}
                    className="block min-w-0"
                  >
                    <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-300">
                      Variant / Model / Reference
                    </span>
                    <input
                      id={`line-reference-${item.categorySlug}-${item.slug}`}
                      type="text"
                      value={item.buyerReference ?? ""}
                      maxLength={rfqLineItemFieldLimits.buyerReference}
                      placeholder="Drawing or part reference"
                      onChange={(event) =>
                        handleLineItemChange(item, "buyerReference", event.target.value)
                      }
                      className="mt-2 min-h-11 w-full border-white/20 bg-white/10 text-sm text-white placeholder:text-slate-400 focus:border-arc-signal focus:ring-arc-signal"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => handleRemoveSelectedProduct(item)}
                    className="min-h-11 w-full border border-white/25 px-3 text-xs font-bold uppercase tracking-[0.1em] text-slate-200 transition hover:border-arc-signal-light hover:text-arc-signal-light sm:w-auto lg:shrink-0"
                    aria-label={`Remove ${item.name} from RFQ list`}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          ) : savedProducts.length === 0 ? (
            <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <p className="text-sm leading-6 text-slate-600">No products selected yet.</p>
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center text-sm font-bold text-arc-blue underline-offset-4 hover:underline"
              >
                Browse Products
              </Link>
            </div>
          ) : null}
        </section>
        <details className="group mb-5 border-b border-arc-line">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-2 marker:hidden">
            <span className="min-w-0">
              <span className="block text-sm font-bold text-arc-midnight">Quick RFQ starters</span>
            </span>
            <span className="shrink-0 text-xs font-bold uppercase tracking-[0.12em] text-arc-blue">
              <span className="group-open:hidden">Open</span>
              <span className="hidden group-open:inline">Close</span>
            </span>
          </summary>
          <div className="border-t border-slate-200 p-4 sm:p-5">
            <p className="text-sm leading-6 text-slate-600">
              Choose a scenario to prefill product requirements, then edit the details before
              submitting.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {rfqQuickTemplates.map((template) => (
                <button
                  key={template.title}
                  type="button"
                  onClick={() => applyQuickTemplate(template)}
                  className="min-h-24 border border-slate-200 bg-white p-4 text-left transition hover:border-arc-blue hover:bg-slate-50"
                >
                  <span className="block text-sm font-black text-arc-midnight">
                    {template.title}
                  </span>
                  <span className="mt-2 block text-xs font-semibold leading-5 text-slate-600">
                    {template.description}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </details>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            id="name"
            label="Name"
            value={values.name}
            error={errors.name}
            required
            autoComplete="name"
            placeholder="Your full name"
            onChange={(value) => updateValue("name", value)}
          />
          <FormField
            id="company"
            label="Company"
            value={values.company}
            error={errors.company}
            required
            autoComplete="organization"
            placeholder="Company name"
            onChange={(value) => updateValue("company", value)}
          />
          <FormField
            id="email"
            label="Email"
            type="email"
            value={values.email}
            error={errors.email}
            required
            autoComplete="email"
            placeholder="name@company.com"
            onChange={(value) => updateValue("email", value)}
          />
          <FormField
            id="whatsapp"
            label="WhatsApp"
            value={values.whatsapp}
            error={errors.whatsapp}
            autoComplete="tel"
            placeholder="+1 000 000 0000"
            onChange={(value) => updateValue("whatsapp", value)}
          />
          <FormField
            id="country"
            label="Country"
            value={values.country}
            error={errors.country}
            required
            autoComplete="country-name"
            placeholder="Destination country"
            onChange={(value) => updateValue("country", value)}
          />
          <FormField
            id="quantity"
            label={
              equipment
                ? "Number of Machines or Systems"
                : hasSearchRequirement
                  ? "Quantity or order plan for the searched item"
                  : "Overall Quantity / Order Plan"
            }
            value={values.quantity}
            error={errors.quantity}
            required={!hasCompleteLineItemQuantities}
            placeholder={
              equipment
                ? "Example: 2 systems"
                : hasCompleteLineItemQuantities
                  ? "Optional summary; line quantities are listed above"
                  : "Example: 500 pcs / mixed order"
            }
            onChange={(value) => updateValue("quantity", value)}
          />
        </div>

        <label htmlFor="productRequirements" className="mt-5 block">
          <span className="text-sm font-bold text-arc-midnight">
            {selectedProducts.length > 0
              ? "Additional Product Requirements"
              : "Product Requirements"}{" "}
            {selectedProducts.length === 0 ? (
              <span className="text-arc-copper">*</span>
            ) : (
              <span className="font-normal text-slate-500">(optional)</span>
            )}
          </span>
          <textarea
            id="productRequirements"
            name="productRequirements"
            rows={5}
            maxLength={rfqFieldLimits.productRequirements}
            value={values.productRequirements}
            onChange={(event) => updateValue("productRequirements", event.target.value)}
            placeholder={
              selectedProducts.length > 0
                ? "Add size, material, torch model, compatibility, packaging or OEM requirements for the selected products."
                : "Product names, part numbers, torch models, material, size, thread, compatible brand or OEM number."
            }
            className="mt-2 w-full border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-arc-blue focus:ring-arc-blue"
            required={selectedProducts.length === 0}
            aria-required={selectedProducts.length === 0}
            aria-invalid={Boolean(errors.productRequirements)}
            aria-describedby={errors.productRequirements ? "productRequirements-error" : undefined}
          />
          {errors.productRequirements ? (
            <p id="productRequirements-error" className="mt-2 text-sm font-semibold text-red-700">
              {errors.productRequirements}
            </p>
          ) : null}
        </label>

        <label htmlFor="message" className="mt-5 block">
          <span className="text-sm font-bold text-arc-midnight">Message</span>
          <textarea
            id="message"
            name="message"
            rows={4}
            maxLength={rfqFieldLimits.message}
            value={values.message}
            onChange={(event) => updateValue("message", event.target.value)}
            placeholder="Packaging requirement, target market, delivery schedule, OEM request or additional notes."
            className="mt-2 w-full border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-arc-blue focus:ring-arc-blue"
          />
        </label>

        <div className="mt-5">
          <label htmlFor="attachments" className="block">
            <span className="text-sm font-bold text-arc-midnight">
              Drawing / Product List / PDF Upload
            </span>
            <input
              id="attachments"
              name="attachments"
              type="file"
              multiple
              accept={rfqAllowedFileExtensions.join(",")}
              onChange={handleFiles}
              className="mt-2 block w-full cursor-pointer border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-700 file:mb-2 file:block file:border-0 file:bg-arc-blue file:px-3 file:py-2 file:text-xs file:font-bold file:uppercase file:tracking-[0.08em] file:text-white hover:border-arc-blue sm:file:mb-0 sm:file:mr-4 sm:file:inline-block sm:file:px-4 sm:file:text-sm sm:file:tracking-[0.12em]"
              aria-invalid={Boolean(errors.attachments)}
              aria-describedby={
                errors.attachments ? "attachments-help attachments-error" : "attachments-help"
              }
            />
          </label>
          <p id="attachments-help" className="mt-2 text-xs leading-5 text-slate-500">
            Accepted: PDF, Excel, CSV, Word, JPG and PNG. Maximum 5 files and 4 MB total. Choose all
            files together. A new selection replaces the previous one. File type, size and content
            signature are checked before delivery. For extra photos, use one numbered PDF and match
            each item to its page.
          </p>
          {errors.attachments ? (
            <div id="attachments-error" className="mt-2 text-sm leading-6">
              <p className="font-semibold text-red-700">{errors.attachments}</p>
              {errors.attachments === rfqAttachmentCountError ? (
                <p className="text-slate-700">
                  Keep your workbook and combine the photos into one numbered PDF. List the photo
                  page for each item in your workbook or in the form. Or send the files by{" "}
                  <a href={siteConfig.emailHref} className="font-semibold text-arc-blue underline">
                    email
                  </a>{" "}
                  or{" "}
                  <a
                    href={siteConfig.whatsappHref}
                    className="font-semibold text-arc-blue underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                  .
                </p>
              ) : null}
            </div>
          ) : null}
          {attachments.length > 0 ? (
            <ol
              role="list"
              aria-label="Selected attachments"
              className="mt-3 divide-y divide-slate-200 border border-slate-200 bg-slate-50 px-3 text-sm leading-6 text-slate-700"
            >
              {attachments.map((file, index) => (
                <li key={index} className="flex items-start gap-2 py-2">
                  <span aria-hidden="true" className="font-semibold tabular-nums text-arc-blue">
                    {index + 1}.
                  </span>
                  <bdi className="min-w-0 [overflow-wrap:anywhere]">{file.name}</bdi>
                </li>
              ))}
            </ol>
          ) : null}
        </div>

        <section
          aria-labelledby="quotation-readiness-title"
          className="mt-6 border-y border-slate-200 py-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-arc-blue">
                Quotation Preparation
              </p>
              <h3
                id="quotation-readiness-title"
                className="mt-2 font-display text-xl font-black text-arc-midnight"
              >
                {quotationReadiness.label}
              </h3>
            </div>
            <p className="border-l-4 border-arc-signal pl-3 text-sm font-bold text-arc-midnight">
              {quotationReadiness.confirmedSignals.length} of 4 buyer details detected
            </p>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
            Complete product references reduce follow-up before quotation. This check does not
            confirm compatibility, price or final technical specifications.
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                Information Provided
              </p>
              {quotationReadiness.confirmedSignals.length > 0 ? (
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                  {quotationReadiness.confirmedSignals.map((signal) => (
                    <li key={signal} className="border-l-2 border-arc-blue pl-3">
                      {signal}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Add a product name or reference, quantity and destination country to begin.
                </p>
              )}
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                Useful Before Final Quotation
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
                {quotationReadiness.followUpItems.slice(0, 3).map((item) => (
                  <li key={item} className="border-l-2 border-slate-300 pl-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={!isInteractive || isSubmitting}
            aria-describedby="rfq-submit-status"
            className="button-base button-primary min-h-12 w-full shrink-0 disabled:cursor-not-allowed disabled:bg-slate-500 sm:w-auto"
          >
            {isSubmitting ? "Submitting..." : "Submit RFQ"}
          </button>
          <p
            id="rfq-submit-status"
            role="status"
            aria-live="polite"
            className="text-xs leading-5 text-slate-500"
          >
            {!isInteractive
              ? "Form fields will be available when the page is ready."
              : isSubmitting
                ? `Securely sending your inquiry. This can take up to ${rfqSubmissionTimeoutSeconds} seconds; keep this page open.`
                : "Your inquiry is validated before submission. Large or sensitive files can also be sent directly by email after initial contact."}
            {isSubmitting && attemptReference ? (
              <span className="mt-1 block font-semibold text-arc-midnight">
                RFQ attempt reference: {attemptReference}. Delivery is not confirmed.
              </span>
            ) : null}
          </p>
        </div>
      </fieldset>
    </form>
  );
}

type FormFieldProps = {
  id: keyof RfqFormValues;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: "text" | "email";
  required?: boolean;
  autoComplete?: string;
  placeholder: string;
};

function FormField({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  required = false,
  autoComplete,
  placeholder,
}: FormFieldProps) {
  const errorId = `${id}-error`;

  return (
    <label htmlFor={id} className="block">
      <span className="text-sm font-bold text-arc-midnight">
        {label} {required ? <span className="text-arc-copper">*</span> : null}
      </span>
      <input
        id={id}
        name={id}
        type={type}
        maxLength={rfqFieldLimits[id]}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="mt-2 min-h-12 w-full border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-arc-blue focus:ring-arc-blue"
        required={required}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      {error ? (
        <p id={errorId} className="mt-2 text-sm font-semibold text-red-700">
          {error}
        </p>
      ) : null}
    </label>
  );
}
