import React from 'react';

const InvoiceTable = ({ invoices }) => {
  if (invoices.length === 0) {
    return (
      <div className="card">
        <div className="card-body text-center py-5">
          <i className="fas fa-file-invoice fa-3x text-muted mb-3"></i>
          <p className="text-muted">No invoices parsed yet</p>
          <p className="text-muted small">
            Download and parse passenger invoices to see them here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header bg-light">
        <h5 className="mb-0">
          <i className="fas fa-file-invoice me-2"></i>
          Parsed Invoices
        </h5>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Invoice No</th>
                <th>Date</th>
                <th>Airline</th>
                <th>Amount</th>
                <th>GSTIN</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map(invoice => (
                <tr key={invoice._id}>
                  <td><code>{invoice.invoiceNumber}</code></td>
                  <td>{new Date(invoice.date).toLocaleDateString()}</td>
                  <td>{invoice.airline}</td>
                  <td>${invoice.amount?.toFixed(2) || '0.00'}</td>
                  <td>{invoice.gstin || 'N/A'}</td>
                  <td>
                    <span className="badge bg-success">Parsed</span>
                  </td>
                  <td>
                    {invoice.pdfPath && (
                      <a 
                        href={`http://localhost:5000/${invoice.pdfPath}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline-primary"
                      >
                        <i className="fas fa-eye me-1"></i>
                        View PDF
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InvoiceTable;