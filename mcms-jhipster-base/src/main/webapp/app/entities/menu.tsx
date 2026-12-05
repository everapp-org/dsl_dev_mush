import React from 'react';
import { translate } from 'react-jhipster';
import { useAppSelector } from 'app/config/store';
import { hasAnyAuthority } from 'app/shared/auth/private-route';
import { AUTHORITIES } from 'app/config/constants';

import MenuItem from 'app/shared/layout/menus/menu-item';

const EntitiesMenu = () => {
  const isAdminOrManager = useAppSelector(state =>
    hasAnyAuthority(state.authentication.account.authorities, [AUTHORITIES.ADMIN, AUTHORITIES.MANAGER]),
  );

  return (
    <>
      {/* prettier-ignore */}
      <MenuItem icon="asterisk" to="/strain">
        {translate('global.menu.entities.strain', null, 'Strain')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/substrate-recipe">
        {translate('global.menu.entities.substrateRecipe', null, 'Substrate Recipe')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/batch">
        {translate('global.menu.entities.batch', null, 'Batch')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/phase-execution">
        {translate('global.menu.entities.phaseExecution', null, 'Phase Execution')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/flush-cycle">
        {translate('global.menu.entities.flushCycle', null, 'Flush Cycle')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/harvest-record">
        {translate('global.menu.entities.harvestRecord', null, 'Harvest Record')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/room">
        {translate('global.menu.entities.room', null, 'Room')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/environmental-target">
        {translate('global.menu.entities.environmentalTarget', null, 'Environmental Target')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/sensor">
        {translate('global.menu.entities.sensor', null, 'Sensor')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/sensor-reading">
        {translate('global.menu.entities.sensorReading', null, 'Sensor Reading')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/environmental-alert">
        {translate('global.menu.entities.environmentalAlert', null, 'Environmental Alert')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/contamination-event">
        {translate('global.menu.entities.contaminationEvent', null, 'Contamination Event')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/product">
        {translate('global.menu.entities.product', null, 'Product')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/supplier">
        {translate('global.menu.entities.supplier', null, 'Supplier')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/supply-order">
        {translate('global.menu.entities.supplyOrder', null, 'Supply Order')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/supply-order-line">
        {translate('global.menu.entities.supplyOrderLine', null, 'Supply Order Line')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/customer">
        {translate('global.menu.entities.customer', null, 'Customer')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/sales-order">
        {translate('global.menu.entities.salesOrder', null, 'Sales Order')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/sales-order-line">
        {translate('global.menu.entities.salesOrderLine', null, 'Sales Order Line')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/material">
        {translate('global.menu.entities.material', null, 'Material')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/inventory-lot">
        {translate('global.menu.entities.inventoryLot', null, 'Inventory Lot')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/stock-movement">
        {translate('global.menu.entities.stockMovement', null, 'Stock Movement')}
      </MenuItem>
      <MenuItem icon="asterisk" to="/batch-material-usage">
        {translate('global.menu.entities.batchMaterialUsage', null, 'Batch Material Usage')}
      </MenuItem>
      {isAdminOrManager && (
        <MenuItem icon="asterisk" to="/cost-record">
          {translate('global.menu.entities.costRecord', null, 'Cost Record')}
        </MenuItem>
      )}
      <MenuItem icon="asterisk" to="/mandatory-field-check">
        {translate('global.menu.entities.mandatoryFieldCheck', null, 'Mandatory Field Check')}
      </MenuItem>
      {isAdminOrManager && (
        <MenuItem icon="asterisk" to="/monthly-report">
          {translate('global.menu.entities.monthlyReport', null, 'Monthly Report')}
        </MenuItem>
      )}
      <MenuItem icon="asterisk" to="/task">
        {translate('global.menu.entities.task', null, 'Task')}
      </MenuItem>
      {/* jhipster-needle-add-entity-to-menu - JHipster will add entities to the menu here */}
    </>
  );
};

export default EntitiesMenu;
