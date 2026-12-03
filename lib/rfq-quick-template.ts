type QuickTemplateFields = {
  productRequirements: string;
  quantity: string;
  message: string;
};

export function applyRfqQuickTemplate<T extends QuickTemplateFields>(
  current: T,
  template: QuickTemplateFields,
): T {
  const existing = current.productRequirements;
  const alreadyIncluded = existing
    .split(/\r?\n[\t ]*\r?\n/)
    .some((paragraph) => paragraph.trim() === template.productRequirements);

  const next = {
    ...current,
    productRequirements: alreadyIncluded
      ? existing
      : existing.trim()
        ? `${existing.trimEnd()}\n\n${template.productRequirements}`
        : template.productRequirements,
    quantity: current.quantity.trim() ? current.quantity : template.quantity,
    message: current.message.trim() ? current.message : template.message,
  };
  return next.productRequirements === existing &&
    next.quantity === current.quantity &&
    next.message === current.message
    ? current
    : next;
}
