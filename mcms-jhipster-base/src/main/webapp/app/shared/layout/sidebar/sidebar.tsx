import './sidebar.scss';

import React, { useState, useEffect, useRef } from 'react';
import { translate } from 'react-jhipster';
import { NavLink as Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Collapse } from 'reactstrap';
import { useAppSelector } from 'app/config/store';
import { hasAnyAuthority } from 'app/shared/auth/private-route';
import { AUTHORITIES } from 'app/config/constants';

export interface ISidebarProps {
  isAuthenticated: boolean;
}

const Sidebar = (props: ISidebarProps) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openSections, setOpenSections] = useState({
    dashboard: false,
    production: true,
    facility: false,
    quality: false,
    supplyChain: false,
    inventory: false,
    products: false,
    finance: false,
    tasks: false,
    administration: false,
  });

  const sidebarRef = useRef<HTMLDivElement>(null);

  const isAdminOrManager = useAppSelector(state =>
    hasAnyAuthority(state.authentication.account.authorities, [AUTHORITIES.ADMIN, AUTHORITIES.MANAGER]),
  );

  const isAdmin = useAppSelector(state => hasAnyAuthority(state.authentication.account.authorities, [AUTHORITIES.ADMIN]));

  // Check if viewport is mobile
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) {
        setIsMobileMenuOpen(false);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Handle click outside to close mobile menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMobile && isMobileMenuOpen && sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        const target = event.target as HTMLElement;
        // Don't close if clicking the hamburger button
        if (!target.closest('.mobile-menu-toggle')) {
          setIsMobileMenuOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobile, isMobileMenuOpen]);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const toggleSection = section => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  if (!props.isAuthenticated) {
    return null;
  }

  return (
    <>
      {/* Mobile hamburger menu button */}
      {isMobile && (
        <button className="mobile-menu-toggle" onClick={toggleMobileMenu} aria-label="Toggle menu">
          <FontAwesomeIcon icon="bars" />
        </button>
      )}

      {/* Overlay for mobile */}
      {isMobile && isMobileMenuOpen && <div className="sidebar-overlay" onClick={() => setIsMobileMenuOpen(false)} />}

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`sidebar ${isOpen ? 'sidebar-open' : 'sidebar-closed'} ${isMobile ? 'sidebar-mobile' : ''} ${isMobileMenuOpen ? 'sidebar-mobile-open' : ''}`}
      >
        {!isMobile && (
          <div className="sidebar-toggle" onClick={toggleSidebar}>
            <FontAwesomeIcon icon={isOpen ? 'chevron-left' : 'chevron-right'} />
          </div>
        )}

        {(isOpen || isMobile) && (
          <div className="sidebar-content">
            {/* Dashboard */}
            <div className="sidebar-section">
              <div className="sidebar-section-header" onClick={() => toggleSection('dashboard')}>
                <FontAwesomeIcon icon="tachometer-alt" className="section-icon" />
                <span className="section-title">{translate('global.sidebar.dashboard', null, 'Dashboard')}</span>
                <FontAwesomeIcon icon={openSections.dashboard ? 'chevron-down' : 'chevron-right'} className="chevron-icon" />
              </div>
              <Collapse isOpen={openSections.dashboard}>
                <div className="sidebar-items">
                  <Link to="/" className="sidebar-item" title={translate('global.sidebar.home', null, 'Home')}>
                    <FontAwesomeIcon icon="home" className="item-icon" />
                    <span>{translate('global.sidebar.home', null, 'Home')}</span>
                  </Link>
                </div>
              </Collapse>
            </div>

            {/* Production */}
            <div className="sidebar-section">
              <div className="sidebar-section-header" onClick={() => toggleSection('production')}>
                <FontAwesomeIcon icon="industry" className="section-icon" />
                <span className="section-title">{translate('global.sidebar.production', null, 'Production')}</span>
                <FontAwesomeIcon icon={openSections.production ? 'chevron-down' : 'chevron-right'} className="chevron-icon" />
              </div>
              <Collapse isOpen={openSections.production}>
                <div className="sidebar-items">
                  <Link to="/batch" className="sidebar-item" title={translate('global.sidebar.batchPlural', null, 'Batches')}>
                    <FontAwesomeIcon icon="boxes" className="item-icon" />
                    <span>{translate('global.sidebar.batchPlural', null, 'Batches')}</span>
                  </Link>
                  <Link to="/strain" className="sidebar-item" title={translate('global.sidebar.strainPlural', null, 'Strains')}>
                    <FontAwesomeIcon icon="dna" className="item-icon" />
                    <span>{translate('global.sidebar.strainPlural', null, 'Strains')}</span>
                  </Link>
                  <Link
                    to="/substrate-recipe"
                    className="sidebar-item"
                    title={translate('global.sidebar.substrateRecipePlural', null, 'Substrate Recipes')}
                  >
                    <FontAwesomeIcon icon="flask" className="item-icon" />
                    <span>{translate('global.sidebar.substrateRecipePlural', null, 'Substrate Recipes')}</span>
                  </Link>
                  <Link
                    to="/phase-execution"
                    className="sidebar-item"
                    title={translate('global.sidebar.phaseExecutionPlural', null, 'Phase Executions')}
                  >
                    <FontAwesomeIcon icon="tasks" className="item-icon" />
                    <span>{translate('global.sidebar.phaseExecutionPlural', null, 'Phase Executions')}</span>
                  </Link>
                  <Link
                    to="/flush-cycle"
                    className="sidebar-item"
                    title={translate('global.sidebar.flushCyclePlural', null, 'Flush Cycles')}
                  >
                    <FontAwesomeIcon icon="sync" className="item-icon" />
                    <span>{translate('global.sidebar.flushCyclePlural', null, 'Flush Cycles')}</span>
                  </Link>
                  <Link
                    to="/harvest-record"
                    className="sidebar-item"
                    title={translate('global.sidebar.harvestRecordPlural', null, 'Harvest Records')}
                  >
                    <FontAwesomeIcon icon="leaf" className="item-icon" />
                    <span>{translate('global.sidebar.harvestRecordPlural', null, 'Harvest Records')}</span>
                  </Link>
                </div>
              </Collapse>
            </div>

            {/* Facility */}
            <div className="sidebar-section">
              <div className="sidebar-section-header" onClick={() => toggleSection('facility')}>
                <FontAwesomeIcon icon="building" className="section-icon" />
                <span className="section-title">{translate('global.sidebar.facility', null, 'Facility')}</span>
                <FontAwesomeIcon icon={openSections.facility ? 'chevron-down' : 'chevron-right'} className="chevron-icon" />
              </div>
              <Collapse isOpen={openSections.facility}>
                <div className="sidebar-items">
                  <Link to="/room" className="sidebar-item" title={translate('global.sidebar.roomPlural', null, 'Rooms')}>
                    <FontAwesomeIcon icon="door-open" className="item-icon" />
                    <span>{translate('global.sidebar.roomPlural', null, 'Rooms')}</span>
                  </Link>
                  <Link to="/sensor" className="sidebar-item" title={translate('global.sidebar.sensorPlural', null, 'Sensors')}>
                    <FontAwesomeIcon icon="microchip" className="item-icon" />
                    <span>{translate('global.sidebar.sensorPlural', null, 'Sensors')}</span>
                  </Link>
                  <Link
                    to="/sensor-reading"
                    className="sidebar-item"
                    title={translate('global.sidebar.sensorReadingPlural', null, 'Sensor Readings')}
                  >
                    <FontAwesomeIcon icon="chart-line" className="item-icon" />
                    <span>{translate('global.sidebar.sensorReadingPlural', null, 'Sensor Readings')}</span>
                  </Link>
                  <Link
                    to="/environmental-target"
                    className="sidebar-item"
                    title={translate('global.sidebar.environmentalTargetPlural', null, 'Environmental Targets')}
                  >
                    <FontAwesomeIcon icon="bullseye" className="item-icon" />
                    <span>{translate('global.sidebar.environmentalTargetPlural', null, 'Environmental Targets')}</span>
                  </Link>
                  <Link
                    to="/environmental-alert"
                    className="sidebar-item"
                    title={translate('global.sidebar.environmentalAlertPlural', null, 'Environmental Alerts')}
                  >
                    <FontAwesomeIcon icon="bell" className="item-icon" />
                    <span>{translate('global.sidebar.environmentalAlertPlural', null, 'Environmental Alerts')}</span>
                  </Link>
                  <Link
                    to="/environmental/dashboard"
                    className="sidebar-item"
                    title={translate('global.sidebar.environmentalDashboard', null, 'Environmental Dashboard')}
                  >
                    <FontAwesomeIcon icon="thermometer-half" className="item-icon" />
                    <span>{translate('global.sidebar.environmentalDashboard', null, 'Environmental Dashboard')}</span>
                  </Link>
                </div>
              </Collapse>
            </div>

            {/* Quality */}
            <div className="sidebar-section">
              <div className="sidebar-section-header" onClick={() => toggleSection('quality')}>
                <FontAwesomeIcon icon="check-circle" className="section-icon" />
                <span className="section-title">{translate('global.sidebar.quality', null, 'Quality')}</span>
                <FontAwesomeIcon icon={openSections.quality ? 'chevron-down' : 'chevron-right'} className="chevron-icon" />
              </div>
              <Collapse isOpen={openSections.quality}>
                <div className="sidebar-items">
                  <Link
                    to="/contamination-event"
                    className="sidebar-item"
                    title={translate('global.sidebar.contaminationEventPlural', null, 'Contamination Events')}
                  >
                    <FontAwesomeIcon icon="exclamation-triangle" className="item-icon" />
                    <span>{translate('global.sidebar.contaminationEventPlural', null, 'Contamination Events')}</span>
                  </Link>
                  <Link
                    to="/mandatory-field-check"
                    className="sidebar-item"
                    title={translate('global.sidebar.mandatoryChecks', null, 'Mandatory Checks')}
                  >
                    <FontAwesomeIcon icon="clipboard-check" className="item-icon" />
                    <span>{translate('global.sidebar.mandatoryChecks', null, 'Mandatory Checks')}</span>
                  </Link>
                </div>
              </Collapse>
            </div>

            {/* Supply Chain */}
            <div className="sidebar-section">
              <div className="sidebar-section-header" onClick={() => toggleSection('supplyChain')}>
                <FontAwesomeIcon icon="truck" className="section-icon" />
                <span className="section-title">{translate('global.sidebar.supplyChain', null, 'Supply Chain')}</span>
                <FontAwesomeIcon icon={openSections.supplyChain ? 'chevron-down' : 'chevron-right'} className="chevron-icon" />
              </div>
              <Collapse isOpen={openSections.supplyChain}>
                <div className="sidebar-items">
                  <Link to="/supplier" className="sidebar-item" title={translate('global.sidebar.supplierPlural', null, 'Suppliers')}>
                    <FontAwesomeIcon icon="parachute-box" className="item-icon" />
                    <span>{translate('global.sidebar.supplierPlural', null, 'Suppliers')}</span>
                  </Link>
                  <Link
                    to="/supply-order"
                    className="sidebar-item"
                    title={translate('global.sidebar.supplyOrderPlural', null, 'Supply Orders')}
                  >
                    <FontAwesomeIcon icon="shopping-cart" className="item-icon" />
                    <span>{translate('global.sidebar.supplyOrderPlural', null, 'Supply Orders')}</span>
                  </Link>
                  <Link
                    to="/supply-order-line"
                    className="sidebar-item"
                    title={translate('global.sidebar.supplyOrderLinePlural', null, 'Supply Order Lines')}
                  >
                    <FontAwesomeIcon icon="list" className="item-icon" />
                    <span>{translate('global.sidebar.supplyOrderLinePlural', null, 'Supply Order Lines')}</span>
                  </Link>
                  <Link to="/customer" className="sidebar-item" title={translate('global.sidebar.customerPlural', null, 'Customers')}>
                    <FontAwesomeIcon icon="users" className="item-icon" />
                    <span>{translate('global.sidebar.customerPlural', null, 'Customers')}</span>
                  </Link>
                  <Link
                    to="/sales-order"
                    className="sidebar-item"
                    title={translate('global.sidebar.salesOrderPlural', null, 'Sales Orders')}
                  >
                    <FontAwesomeIcon icon="receipt" className="item-icon" />
                    <span>{translate('global.sidebar.salesOrderPlural', null, 'Sales Orders')}</span>
                  </Link>
                  <Link
                    to="/sales-order-line"
                    className="sidebar-item"
                    title={translate('global.sidebar.salesOrderLinePlural', null, 'Sales Order Lines')}
                  >
                    <FontAwesomeIcon icon="list-alt" className="item-icon" />
                    <span>{translate('global.sidebar.salesOrderLinePlural', null, 'Sales Order Lines')}</span>
                  </Link>
                </div>
              </Collapse>
            </div>

            {/* Inventory */}
            <div className="sidebar-section">
              <div className="sidebar-section-header" onClick={() => toggleSection('inventory')}>
                <FontAwesomeIcon icon="warehouse" className="section-icon" />
                <span className="section-title">{translate('global.sidebar.inventory', null, 'Inventory')}</span>
                <FontAwesomeIcon icon={openSections.inventory ? 'chevron-down' : 'chevron-right'} className="chevron-icon" />
              </div>
              <Collapse isOpen={openSections.inventory}>
                <div className="sidebar-items">
                  <Link to="/material" className="sidebar-item" title={translate('global.sidebar.materialPlural', null, 'Materials')}>
                    <FontAwesomeIcon icon="box" className="item-icon" />
                    <span>{translate('global.sidebar.materialPlural', null, 'Materials')}</span>
                  </Link>
                  <Link
                    to="/inventory-lot"
                    className="sidebar-item"
                    title={translate('global.sidebar.inventoryLotPlural', null, 'Inventory Lots')}
                  >
                    <FontAwesomeIcon icon="layer-group" className="item-icon" />
                    <span>{translate('global.sidebar.inventoryLotPlural', null, 'Inventory Lots')}</span>
                  </Link>
                  <Link
                    to="/stock-movement"
                    className="sidebar-item"
                    title={translate('global.sidebar.stockMovementPlural', null, 'Stock Movements')}
                  >
                    <FontAwesomeIcon icon="exchange-alt" className="item-icon" />
                    <span>{translate('global.sidebar.stockMovementPlural', null, 'Stock Movements')}</span>
                  </Link>
                  <Link
                    to="/batch-material-usage"
                    className="sidebar-item"
                    title={translate('global.sidebar.batchMaterialUsage', null, 'Batch Material Usage')}
                  >
                    <FontAwesomeIcon icon="cogs" className="item-icon" />
                    <span>{translate('global.sidebar.batchMaterialUsage', null, 'Batch Material Usage')}</span>
                  </Link>
                </div>
              </Collapse>
            </div>

            {/* Products */}
            <div className="sidebar-section">
              <div className="sidebar-section-header" onClick={() => toggleSection('products')}>
                <FontAwesomeIcon icon="cube" className="section-icon" />
                <span className="section-title">{translate('global.sidebar.productsSection', null, 'Products')}</span>
                <FontAwesomeIcon icon={openSections.products ? 'chevron-down' : 'chevron-right'} className="chevron-icon" />
              </div>
              <Collapse isOpen={openSections.products}>
                <div className="sidebar-items">
                  <Link to="/product" className="sidebar-item" title={translate('global.sidebar.productsSection', null, 'Products')}>
                    <FontAwesomeIcon icon="shopping-bag" className="item-icon" />
                    <span>{translate('global.sidebar.productsSection', null, 'Products')}</span>
                  </Link>
                </div>
              </Collapse>
            </div>

            {/* Finance */}
            {isAdminOrManager && (
              <div className="sidebar-section">
                <div className="sidebar-section-header" onClick={() => toggleSection('finance')}>
                  <FontAwesomeIcon icon="dollar-sign" className="section-icon" />
                  <span className="section-title">{translate('global.sidebar.finance', null, 'Finance')}</span>
                  <FontAwesomeIcon icon={openSections.finance ? 'chevron-down' : 'chevron-right'} className="chevron-icon" />
                </div>
                <Collapse isOpen={openSections.finance}>
                  <div className="sidebar-items">
                    <Link
                      to="/cost-record"
                      className="sidebar-item"
                      title={translate('global.sidebar.costRecordPlural', null, 'Cost Records')}
                    >
                      <FontAwesomeIcon icon="money-bill" className="item-icon" />
                      <span>{translate('global.sidebar.costRecordPlural', null, 'Cost Records')}</span>
                    </Link>
                    <Link
                      to="/monthly-report"
                      className="sidebar-item"
                      title={translate('global.sidebar.monthlyReportPlural', null, 'Monthly Reports')}
                    >
                      <FontAwesomeIcon icon="file-invoice-dollar" className="item-icon" />
                      <span>{translate('global.sidebar.monthlyReportPlural', null, 'Monthly Reports')}</span>
                    </Link>
                  </div>
                </Collapse>
              </div>
            )}

            {/* Tasks */}
            <div className="sidebar-section">
              <div className="sidebar-section-header" onClick={() => toggleSection('tasks')}>
                <FontAwesomeIcon icon="clipboard-list" className="section-icon" />
                <span className="section-title">{translate('global.sidebar.tasksSection', null, 'Tasks')}</span>
                <FontAwesomeIcon icon={openSections.tasks ? 'chevron-down' : 'chevron-right'} className="chevron-icon" />
              </div>
              <Collapse isOpen={openSections.tasks}>
                <div className="sidebar-items">
                  <Link to="/task" className="sidebar-item" title={translate('global.sidebar.tasksSection', null, 'Tasks')}>
                    <FontAwesomeIcon icon="check-square" className="item-icon" />
                    <span>{translate('global.sidebar.tasksSection', null, 'Tasks')}</span>
                  </Link>
                </div>
              </Collapse>
            </div>

            {/* Administration */}
            {isAdmin && (
              <div className="sidebar-section">
                <div className="sidebar-section-header" onClick={() => toggleSection('administration')}>
                  <FontAwesomeIcon icon="user-shield" className="section-icon" />
                  <span className="section-title">{translate('global.sidebar.administration', null, 'Administration')}</span>
                  <FontAwesomeIcon icon={openSections.administration ? 'chevron-down' : 'chevron-right'} className="chevron-icon" />
                </div>
                <Collapse isOpen={openSections.administration}>
                  <div className="sidebar-items">
                    <Link
                      to="/admin/user-management"
                      className="sidebar-item"
                      title={translate('global.sidebar.userManagement', null, 'User Management')}
                    >
                      <FontAwesomeIcon icon="users-cog" className="item-icon" />
                      <span>{translate('global.sidebar.userManagement', null, 'User Management')}</span>
                    </Link>
                    <Link to="/admin/metrics" className="sidebar-item" title={translate('global.sidebar.metrics', null, 'Metrics')}>
                      <FontAwesomeIcon icon="tachometer-alt" className="item-icon" />
                      <span>{translate('global.sidebar.metrics', null, 'Metrics')}</span>
                    </Link>
                    <Link to="/admin/health" className="sidebar-item" title={translate('global.sidebar.health', null, 'Health')}>
                      <FontAwesomeIcon icon="heart" className="item-icon" />
                      <span>{translate('global.sidebar.health', null, 'Health')}</span>
                    </Link>
                    <Link
                      to="/admin/configuration"
                      className="sidebar-item"
                      title={translate('global.sidebar.configuration', null, 'Configuration')}
                    >
                      <FontAwesomeIcon icon="cog" className="item-icon" />
                      <span>{translate('global.sidebar.configuration', null, 'Configuration')}</span>
                    </Link>
                    <Link to="/admin/logs" className="sidebar-item" title={translate('global.sidebar.logs', null, 'Logs')}>
                      <FontAwesomeIcon icon="file-alt" className="item-icon" />
                      <span>{translate('global.sidebar.logs', null, 'Logs')}</span>
                    </Link>
                    <Link to="/admin/docs" className="sidebar-item" title={translate('global.sidebar.apiDocs', null, 'API Docs')}>
                      <FontAwesomeIcon icon="book" className="item-icon" />
                      <span>{translate('global.sidebar.apiDocs', null, 'API Docs')}</span>
                    </Link>
                  </div>
                </Collapse>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Sidebar;
