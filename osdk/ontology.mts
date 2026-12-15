import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4773 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSpecialtyMerchandise = defineObject({
  apiName: "SpecialtyMerchandise",
  displayName: "Specialty Merchandise Item",
  pluralDisplayName: "Specialty Merchandise Items",
  description: "A retail product line item managed within a specialty store, classified under ISIC 4773 sub-categories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    categoryCode: str(),
    unitPrice: dbl(),
    stockQuantity: int(),
    isDiscontinued: bool(),
    lastRestockedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalesTransaction = defineObject({
  apiName: "SalesTransaction",
  displayName: "Sales Transaction Record",
  pluralDisplayName: "Sales Transaction Records",
  description: "A logged point-of-sale transaction capturing item sale, payment method, and timestamp.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionTotal: dbl(),
    paymentMethod: str(),
    transactionTimestamp: ts(),
    isReturn: bool(),
    staffId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFloorStaffMember = defineObject({
  apiName: "FloorStaffMember",
  displayName: "Floor Staff Member",
  pluralDisplayName: "Floor Staff Members",
  description: "An individual assigned to specialty store floor operations including sales, stocking, and customer assistance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    staffName: str(),
    roleCode: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorSupplyOrder = defineObject({
  apiName: "VendorSupplyOrder",
  displayName: "Vendor Supply Order",
  pluralDisplayName: "Vendor Supply Orders",
  description: "A purchase order placed with a registered specialty merchandise vendor for inventory replenishment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorId: str(),
    orderTotal: dbl(),
    orderedAt: ts(),
    expectedDeliveryAt: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityConcernFlag = defineObject({
  apiName: "QualityConcernFlag",
  displayName: "Quality Concern Flag",
  pluralDisplayName: "Quality Concern Flags",
  description: "A governance flag raised when a merchandise item or transaction triggers a quality or compliance review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    severityLevel: str(),
    concernDescription: str(),
    flaggedAt: ts(),
    isResolved: bool(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStoreShiftSchedule = defineObject({
  apiName: "StoreShiftSchedule",
  displayName: "Store Shift Schedule",
  pluralDisplayName: "Store Shift Schedules",
  description: "A time-bounded schedule block assigning floor staff to specific operational windows within the store.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleDate: ts(),
    blockStart: ts(),
    blockEnd: ts(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMerchandiseSoldInTransaction = defineLink({
  apiName: "merchandiseSoldInTransaction",
  one: {
    object: objSpecialtyMerchandise,
    metadata: {
      apiName: "soldInTransactions",
      displayName: "soldInTransactions",
      pluralDisplayName: "soldInTransactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesTransaction,
    metadata: {
      apiName: "transactionItems",
      displayName: "transactionItems",
      pluralDisplayName: "transactionItems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStaffProcessedTransaction = defineLink({
  apiName: "staffProcessedTransaction",
  one: {
    object: objFloorStaffMember,
    metadata: {
      apiName: "processedTransactions",
      displayName: "processedTransactions",
      pluralDisplayName: "processedTransactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesTransaction,
    metadata: {
      apiName: "processingStaff",
      displayName: "processingStaff",
      pluralDisplayName: "processingStaff",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVendorFulfillsSupplyOrder = defineLink({
  apiName: "vendorFulfillsSupplyOrder",
  one: {
    object: objVendorSupplyOrder,
    metadata: {
      apiName: "fulfillsMerchandise",
      displayName: "fulfillsMerchandise",
      pluralDisplayName: "fulfillsMerchandise",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpecialtyMerchandise,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConcernFlaggedForMerchandise = defineLink({
  apiName: "concernFlaggedForMerchandise",
  one: {
    object: objQualityConcernFlag,
    metadata: {
      apiName: "flaggedMerchandise",
      displayName: "flaggedMerchandise",
      pluralDisplayName: "flaggedMerchandise",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpecialtyMerchandise,
    metadata: {
      apiName: "concernFlags",
      displayName: "concernFlags",
      pluralDisplayName: "concernFlags",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftAssignedToStaff = defineLink({
  apiName: "shiftAssignedToStaff",
  one: {
    object: objStoreShiftSchedule,
    metadata: {
      apiName: "assignedStaff",
      displayName: "assignedStaff",
      pluralDisplayName: "assignedStaff",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFloorStaffMember,
    metadata: {
      apiName: "shiftBlocks",
      displayName: "shiftBlocks",
      pluralDisplayName: "shiftBlocks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogSalesTransaction = defineCreateObjectAction({
  objectType: objSalesTransaction,
  apiName: "log-sales-transaction",
  displayName: "Log Sales Transaction",
  description: "Records a new point-of-sale transaction with payment details and staff attribution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionTotal: reqDbl(),
    paymentMethod: reqStr(),
    transactionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseQualityConcern = defineCreateObjectAction({
  objectType: objQualityConcernFlag,
  apiName: "raise-quality-concern",
  displayName: "Raise Quality Concern",
  description: "Creates a new quality or compliance concern flag against a merchandise item or transaction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severityLevel: reqStr(),
    concernDescription: reqStr(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceVendorSupplyOrder = defineCreateObjectAction({
  objectType: objVendorSupplyOrder,
  apiName: "place-vendor-supply-order",
  displayName: "Place Vendor Supply Order",
  description: "Initiates a new purchase order to a registered vendor for inventory replenishment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vendorId: reqStr(),
    orderTotal: reqDbl(),
    orderedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignFloorStaffShift = defineCreateObjectAction({
  objectType: objStoreShiftSchedule,
  apiName: "assign-floor-staff-shift",
  displayName: "Assign Floor Staff Shift",
  description: "Creates or updates a shift schedule block assigning a staff member to an operational window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleDate: reqTs(),
    blockStart: reqTs(),
    blockEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveQualityConcern = defineCreateObjectAction({
  objectType: objQualityConcernFlag,
  apiName: "resolve-quality-concern",
  displayName: "Resolve Quality Concern",
  description: "Marks an existing quality concern flag as resolved with a resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severityLevel: reqStr(),
    concernDescription: reqStr(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
