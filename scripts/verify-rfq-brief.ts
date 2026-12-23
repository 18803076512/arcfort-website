import assert from "node:assert/strict";
import { stageRfqBrief, takeRfqBrief, type RfqBrief } from "../lib/rfq-brief.ts";

export function verifyPrivateBrief(draft: RfqBrief) {
  const target = new URL(stageRfqBrief(draft), "https://www.arcfortweld.com");
  assert.equal(target.pathname, "/rfq");
  assert.deepEqual([...target.searchParams.keys()], ["brief"]);
  const briefId = target.searchParams.get("brief");
  assert.ok(briefId);
  assert.match(briefId, /^[0-9a-f-]{36}$/);
  assert.deepEqual(takeRfqBrief(briefId), draft);
  assert.equal(takeRfqBrief(briefId), undefined);
  assert.doesNotMatch(
    draft.productRequirements,
    /^(?:Quantity(?: \/ trial-order plan| or trial-order plan)?|Trial-order quantity plan|Destination country):/m,
  );
  assert.doesNotMatch(
    draft.productRequirements,
    /I can provide|sample will be provided|will be uploaded on the RFQ form/i,
  );
  assert.equal(target.hash, "");
  return target;
}
