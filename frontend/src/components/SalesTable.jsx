import React from 'react'
import '../styles/SalesTable.css'

const SalesTable = ({ sales }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  return (
    <div className="sales-table-container">
      <table className="sales-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Customer Name</th>
            <th>Phone</th>
            <th>Region</th>
            <th>Gender</th>
            <th>Age</th>
            <th>Product</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Price/Unit</th>
            <th>Discount %</th>
            <th>Final Amount</th>
            <th>Payment Method</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale, index) => (
            <tr key={sale._id || index}>
              <td>{formatDate(sale.date)}</td>
              <td>{sale.customerName}</td>
              <td>{sale.phoneNumber}</td>
              <td>{sale.customerRegion}</td>
              <td>{sale.gender}</td>
              <td>{sale.age}</td>
              <td>{sale.productName}</td>
              <td>{sale.productCategory}</td>
              <td>{sale.quantity}</td>
              <td>{formatCurrency(sale.pricePerUnit)}</td>
              <td>{sale.discountPercentage}%</td>
              <td className="amount-cell">{formatCurrency(sale.finalAmount)}</td>
              <td>{sale.paymentMethod}</td>
              <td>
                <span className={`status-badge status-${sale.orderStatus?.toLowerCase()}`}>
                  {sale.orderStatus}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default SalesTable