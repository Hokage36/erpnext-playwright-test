import type { PurchaseOrderInput } from '../pages/modules/buying/purchase-order.page';
import type { SalesOrderInput } from '../pages/modules/selling/sales-order.page';

export const salesOrderData: SalesOrderInput = {
  customer: 'CongTyTnhhVivo',
  deliveryDate: '14-03-2026',
  warehouse: 'KhoHangPhiaDong01 - AD',
  itemCode: 'AKS001',
};

export const purchaseOrderData: PurchaseOrderInput = {
  supplier: 'NhaCungCap1',
  scheduleDate: '14-03-2026',
  warehouse: 'KhoHangPhiaDong01 - AD',
  itemCode: 'AKS001',
};
