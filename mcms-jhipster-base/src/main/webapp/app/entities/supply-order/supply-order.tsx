import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button, Table } from 'reactstrap';
import { TextFormat, getSortState, translate } from 'react-jhipster';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSort, faSortDown, faSortUp } from '@fortawesome/free-solid-svg-icons';
import { APP_LOCAL_DATE_FORMAT } from 'app/config/constants';
import { ASC, DESC } from 'app/shared/util/pagination.constants';
import { overrideSortStateWithQueryParams } from 'app/shared/util/entity-utils';
import { useAppDispatch, useAppSelector } from 'app/config/store';

import { getEntities } from './supply-order.reducer';

export const SupplyOrder = () => {
  const dispatch = useAppDispatch();

  const pageLocation = useLocation();
  const navigate = useNavigate();

  const [sortState, setSortState] = useState(overrideSortStateWithQueryParams(getSortState(pageLocation, 'id'), pageLocation.search));

  const supplyOrderList = useAppSelector(state => state.supplyOrder.entities);
  const loading = useAppSelector(state => state.supplyOrder.loading);

  const getAllEntities = () => {
    dispatch(
      getEntities({
        sort: `${sortState.sort},${sortState.order}`,
      }),
    );
  };

  const sortEntities = () => {
    getAllEntities();
    const endURL = `?sort=${sortState.sort},${sortState.order}`;
    if (pageLocation.search !== endURL) {
      navigate(`${pageLocation.pathname}${endURL}`);
    }
  };

  useEffect(() => {
    sortEntities();
  }, [sortState.order, sortState.sort]);

  const sort = p => () => {
    setSortState({
      ...sortState,
      order: sortState.order === ASC ? DESC : ASC,
      sort: p,
    });
  };

  const handleSyncList = () => {
    sortEntities();
  };

  const getSortIconByFieldName = (fieldName: string) => {
    const sortFieldName = sortState.sort;
    const order = sortState.order;
    if (sortFieldName !== fieldName) {
      return faSort;
    }
    return order === ASC ? faSortUp : faSortDown;
  };

  return (
    <div>
      <h1 id="supply-order-heading" data-cy="SupplyOrderHeading">
        {translate('mcmsApp.supplyOrder.home.title', null, 'Supply Orders')}
        <div className="d-flex justify-content-end">
          <Button className="me-2" color="info" onClick={handleSyncList} disabled={loading} aria-disabled={loading}>
            <FontAwesomeIcon icon="sync" spin={loading} /> Refresh list
          </Button>
          <Link to="/supply-order/new" className="btn btn-primary jh-create-entity" id="jh-create-entity" data-cy="entityCreateButton">
            <FontAwesomeIcon icon="plus" />
            &nbsp; Create a new Supply Order
          </Link>
        </div>
      </h1>
      <div className="table-responsive">
        {supplyOrderList && supplyOrderList.length > 0 ? (
          <Table responsive>
            <thead>
              <tr>
                <th scope="col" className="hand" onClick={sort('id')}>
                  ID <FontAwesomeIcon icon={getSortIconByFieldName('id')} />
                </th>
                <th scope="col" className="hand" onClick={sort('orderCode')}>
                  Order Code <FontAwesomeIcon icon={getSortIconByFieldName('orderCode')} />
                </th>
                <th scope="col" className="hand" onClick={sort('orderDate')}>
                  Order Date <FontAwesomeIcon icon={getSortIconByFieldName('orderDate')} />
                </th>
                <th scope="col" className="hand" onClick={sort('expectedDeliveryDate')}>
                  Expected Delivery Date <FontAwesomeIcon icon={getSortIconByFieldName('expectedDeliveryDate')} />
                </th>
                <th scope="col" className="hand" onClick={sort('actualDeliveryDate')}>
                  Actual Delivery Date <FontAwesomeIcon icon={getSortIconByFieldName('actualDeliveryDate')} />
                </th>
                <th scope="col" className="hand" onClick={sort('status')}>
                  Status <FontAwesomeIcon icon={getSortIconByFieldName('status')} />
                </th>
                <th scope="col" className="hand" onClick={sort('totalAmount')}>
                  Total Amount <FontAwesomeIcon icon={getSortIconByFieldName('totalAmount')} />
                </th>
                <th scope="col" className="hand" onClick={sort('currency')}>
                  Currency <FontAwesomeIcon icon={getSortIconByFieldName('currency')} />
                </th>
                <th scope="col" className="hand" onClick={sort('shippingAddress')}>
                  Shipping Address <FontAwesomeIcon icon={getSortIconByFieldName('shippingAddress')} />
                </th>
                <th scope="col" className="hand" onClick={sort('note')}>
                  Note <FontAwesomeIcon icon={getSortIconByFieldName('note')} />
                </th>
                <th scope="col">
                  Supplier <FontAwesomeIcon icon="sort" />
                </th>
                <th scope="col" />
              </tr>
            </thead>
            <tbody>
              {supplyOrderList.map((supplyOrder, i) => (
                <tr key={`entity-${i}`} data-cy="entityTable">
                  <td>
                    <Button tag={Link} to={`/supply-order/${supplyOrder.id}`} color="link" size="sm">
                      {supplyOrder.id}
                    </Button>
                  </td>
                  <td>{supplyOrder.orderCode}</td>
                  <td>
                    {supplyOrder.orderDate ? <TextFormat type="date" value={supplyOrder.orderDate} format={APP_LOCAL_DATE_FORMAT} /> : null}
                  </td>
                  <td>
                    {supplyOrder.expectedDeliveryDate ? (
                      <TextFormat type="date" value={supplyOrder.expectedDeliveryDate} format={APP_LOCAL_DATE_FORMAT} />
                    ) : null}
                  </td>
                  <td>
                    {supplyOrder.actualDeliveryDate ? (
                      <TextFormat type="date" value={supplyOrder.actualDeliveryDate} format={APP_LOCAL_DATE_FORMAT} />
                    ) : null}
                  </td>
                  <td>{supplyOrder.status}</td>
                  <td>{supplyOrder.totalAmount}</td>
                  <td>{supplyOrder.currency}</td>
                  <td>{supplyOrder.shippingAddress}</td>
                  <td>{supplyOrder.note}</td>
                  <td>
                    {supplyOrder.supplier ? <Link to={`/supplier/${supplyOrder.supplier.id}`}>{supplyOrder.supplier.name}</Link> : ''}
                  </td>
                  <td className="text-end">
                    <div className="btn-group flex-btn-group-container">
                      <Button
                        tag={Link}
                        to={`/supply-order/${supplyOrder.id}`}
                        color="info"
                        size="sm"
                        data-cy="entityDetailsButton"
                        aria-label="View"
                      >
                        <FontAwesomeIcon icon="eye" /> <span className="d-none d-md-inline">View</span>
                      </Button>
                      <Button
                        tag={Link}
                        to={`/supply-order/${supplyOrder.id}/edit`}
                        color="primary"
                        size="sm"
                        data-cy="entityEditButton"
                        aria-label="Edit"
                      >
                        <FontAwesomeIcon icon="pencil-alt" /> <span className="d-none d-md-inline">Edit</span>
                      </Button>
                      <Button
                        onClick={() => (window.location.href = `/supply-order/${supplyOrder.id}/delete`)}
                        color="danger"
                        size="sm"
                        data-cy="entityDeleteButton"
                        aria-label="Delete"
                      >
                        <FontAwesomeIcon icon="trash" /> <span className="d-none d-md-inline">Delete</span>
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          !loading && <div className="alert alert-warning">No Supply Orders found</div>
        )}
      </div>
    </div>
  );
};

export default SupplyOrder;
