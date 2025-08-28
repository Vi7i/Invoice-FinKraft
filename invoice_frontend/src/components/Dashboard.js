import React, { useState, useEffect } from 'react';
import PassengerList from './PassengerList';
import InvoiceTable from './InvoiceTable';
import { passengerAPI, invoiceAPI } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import '../styles/Dashboard.css';

//DASBOARD


const Dashboard = () => {
  const [passengers, setPassengers] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingStates, setLoadingStates] = useState({});
  const [activeTab, setActiveTab] = useState('passengers');
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [passengersResponse, invoicesResponse] = await Promise.all([
        passengerAPI.getAll(),
        invoiceAPI.getAll()
      ]);
      
      setPassengers(passengersResponse.data);
      setInvoices(invoicesResponse.data);
      
      // Fetch summary data
      try {
        const summaryResponse = await invoiceAPI.getSummary();
        setSummary(summaryResponse.data);
      } catch (err) {
        console.error('Failed to fetch summary:', err);
      }
      
    } catch (err) {
      setError('Failed to fetch data. Please check if the server is running.');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (passengerId) => {
    setLoadingStates(prev => ({ ...prev, [`download-${passengerId}`]: true }));
    
    try {
      const response = await passengerAPI.downloadInvoice(passengerId);
      setPassengers(prev => 
        prev.map(p => p._id === passengerId ? response.data : p)
      );
    } catch (err) {
      console.error('Download failed:', err);
      setError('Download failed. Please try again.');
    } finally {
      setLoadingStates(prev => ({ ...prev, [`download-${passengerId}`]: false }));
    }
  };

  const handleParse = async (passengerId) => {
    setLoadingStates(prev => ({ ...prev, [`parse-${passengerId}`]: true }));
    
    try {
      const response = await passengerAPI.parseInvoice(passengerId);
      setPassengers(prev => 
        prev.map(p => p._id === passengerId ? response.data.passenger : p)
      );
      
      // Refresh invoices list if parsing was successful
      if (response.data.invoice) {
        const invoicesResponse = await invoiceAPI.getAll();
        setInvoices(invoicesResponse.data);
        
        // Refresh summary
        const summaryResponse = await invoiceAPI.getSummary();
        setSummary(summaryResponse.data);
      }
    } catch (err) {
      console.error('Parse failed:', err);
      setError('Parse failed. Please try again.');
    } finally {
      setLoadingStates(prev => ({ ...prev, [`parse-${passengerId}`]: false }));
    }
  };

  const handleToggleReview = async (passengerId, needsReview) => {
    try {
      await passengerAPI.toggleReview(passengerId, needsReview);
      setPassengers(prev => 
        prev.map(p => p._id === passengerId ? { ...p, needsReview } : p)
      );
    } catch (err) {
      console.error('Failed to update review status:', err);
    }
  };

  const refreshData = () => {
    setError(null);
    fetchData();
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
          <LoadingSpinner size="lg" text="Loading application data..." />
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      {error && (
        <div className="alert alert-warning alert-dismissible fade show" role="alert">
          <strong>Warning!</strong> {error}
          <button type="button" className="btn-close" onClick={() => setError(null)}></button>
        </div>
      )}
      
      <div className="row mb-4">
        <div className="col-md-8">
          <h2>Airline Invoice Dashboard</h2>
        </div>
        <div className="col-md-4 text-end">
          <button className="btn btn-outline-primary" onClick={refreshData}>
            <i className="fas fa-sync-alt me-1"></i>
            Refresh Data
          </button>
        </div>
      </div>

      {summary && (
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card bg-primary text-white">
              <div className="card-body">
                <h6 className="card-title">Total Invoices</h6>
                <h3 className="card-text">{summary.totalInvoices}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-success text-white">
              <div className="card-body">
                <h6 className="card-title">Successful Parses</h6>
                <h3 className="card-text">{summary.successfulParses}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-warning text-white">
              <div className="card-body">
                <h6 className="card-title">Pending Downloads</h6>
                <h3 className="card-text">{summary.pendingDownloads}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-info text-white">
              <div className="card-body">
                <h6 className="card-title">Total Amount</h6>
                <h3 className="card-text">${summary.totalAmount?.toFixed(2) || '0.00'}</h3>
              </div>
            </div>
          </div>
        </div>
      )}

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'passengers' ? 'active' : ''}`}
            onClick={() => setActiveTab('passengers')}
          >
            <i className="fas fa-users me-1"></i>
            Passengers ({passengers.length})
          </button>
        </li>
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'invoices' ? 'active' : ''}`}
            onClick={() => setActiveTab('invoices')}
          >
            <i className="fas fa-file-invoice me-1"></i>
            Invoices ({invoices.length})
          </button>
        </li>
      </ul>

      {activeTab === 'passengers' ? (
        <PassengerList 
          passengers={passengers} 
          onDownload={handleDownload}
          onParse={handleParse}
          onToggleReview={handleToggleReview}
          loadingStates={loadingStates}
        />
      ) : (
        <InvoiceTable invoices={invoices} />
      )}
    </div>
  );
};

export default Dashboard;