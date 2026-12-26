// Update the date after a substantive workbook revision. Recheck the file digest
// even when the bytes change only because the workbook was re-saved.
export const rfqWorkbookRevisions = [
  {
    path: "/downloads/arcfort-distributor-rfq-workbook.xlsx",
    lastModified: "2026-12-25",
    sha256: "3ea7d315e0ccb2fae3eae4c4c4532111dade4060dc4041d37f9e0e1391ccda36",
  },
  {
    path: "/downloads/arcfort-welding-machine-rfq.xlsx",
    lastModified: "2026-12-25",
    sha256: "c0da66b2c7467955b311139860e8123f8c78bb7d5a3addd32b672fbf59a57e95",
  },
  {
    path: "/downloads/arcfort-plasma-consumables-rfq.xlsx",
    lastModified: "2026-12-25",
    sha256: "15400bda72418a7ef3bf5ddd3e8ec9f1e4c6449d8d3b53a502d32a174bcd98ab",
  },
  {
    path: "/downloads/arcfort-oem-project-brief.xlsx",
    lastModified: "2026-12-25",
    sha256: "740be9c62cec7d24f23d7bcd1cc709a3dbdbe8f5097d2821334f0c30be11ce6e",
  },
] as const;
