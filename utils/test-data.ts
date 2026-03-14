// utils/test-data.util.ts
export const SalesOrderData = {
  customer: 'CongTyTnhhVivo',
  itemText: 'AKS001',
  warehouseText: 'KhoHangPhiaDong01 - AD',
};

export const BuyingData = {
  supplier: 'NhaCungCap1',
  item: 'AKS001',
  warehouse: 'KhoHangPhiaDong01 - AD',
  requester: '14-03-2026',
};

export const StockData = {
  supplierReceipt: 'NhaCungCap1',
  stockEntryType: 'Nhap kho',
  targetWarehouse: 'KhoHangPhiaDong01 - AD',
};

export const BuyingStockData = {
  supplier: 'NhaCungCap1',
  itemName: 'AKS001',
  quantity: '1000',
  rate: '50000',
  targetWarehouseBuying: 'KhoHangPhiaDong01 - AD',
  targetWarehouseStock: 'KhoHangPhiaDong01 - AD',
  taxTemplate: 'VAT - AD',
};

export const ShipmentData = {
  customer: 'CongTyTnhhVivo',
  contact: 'xuan chi',
  note: 'giao hang',

  addressTitle: 'Dia chi B',
  addressLine: 'so 16/26/1',
  city: 'ha noi',
  contactName: 'xuan chi',

  packageRow:
    '.form-column.col-sm-6 .grid-row .data-row div:nth-child(3)',

  shipmentUrl: 'http://localhost:8080/app/shipment/SHIPMENT-00002',
};
