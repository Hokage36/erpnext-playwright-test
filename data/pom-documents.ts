import type { PurchaseOrderInput } from '../pages/modules/buying/purchase-order.page';
import type { RequestForQuotationInput } from '../pages/modules/buying/request-for-quotation.page';
import type { CustomerInput } from '../pages/modules/selling/customer.page';
import type { QuotationInput } from '../pages/modules/selling/quotation.page';
import type { SalesOrderInput } from '../pages/modules/selling/sales-order.page';
import type { ItemInput } from '../pages/modules/stock/item.page';
import type { WarehouseInput } from '../pages/modules/stock/warehouse.page';

export const salesOrderPomData: SalesOrderInput = {
  customer: 'CongTyTnhhVivo',
  deliveryDate: '14-03-2026',
  warehouse: 'KhoHangPhiaDong01 - AD',
  itemCode: 'AKS001',
};

export const purchaseOrderPomData: PurchaseOrderInput = {
  supplier: 'NhaCungCap1',
  scheduleDate: '14-03-2026',
  warehouse: 'KhoHangPhiaDong01 - AD',
  itemCode: 'AKS001',
};

export const quotationPomData: QuotationInput = {
  customer: 'CongTyTnhhVivo',
  itemCode: 'AKS001',
  warehouse: 'KhoHangPhiaDong01 - AD',
};

export const customerPomData: CustomerInput = {
  customerName: 'Cong Ty Fuji',
  customerGroup: 'Government',
  territory: 'Vietnam',
  salesPartner: 'Administrator',
};

export const requestForQuotationPomData: RequestForQuotationInput = {
  supplier: 'NhaCungCap1',
  itemCode: 'AKS001',
  warehouse: 'KhoHangPhiaDong01 - AD',
};

export const warehousePomData: WarehouseInput = {
  warehouseName: 'KhoHang02',
};

export const itemPomData: ItemInput = {
  itemCode: 'MH-01',
  itemGroup: 'Demo Item Group',
};
