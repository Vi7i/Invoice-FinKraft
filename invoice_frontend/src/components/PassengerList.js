import React, { useState } from 'react';
import StatusBadge from './StatusBadge';
import LoadingSpinner from './LoadingSpinner';

const PassengerList = ({ 
  passengers, 
  onDownload, 
  onParse, 
  onToggleReview,
  loadingStates 
}) => {
  const [reviewedPassengers, setReviewedPassengers] = useState({});

  const handleReviewToggle = (passengerId) => {
    const newState = !reviewedPassengers[passengerId];
    setReviewedPassengers(prev => ({ ...prev, [passengerId]: newState }));
    onToggleReview(passengerId, newState);
  };

  if (passengers.length === 0) {
    return (
      <div className="card">
        <div className="card-body text-center py-5">
          <i className="fas fa-users fa-3x text-muted mb-3"></i>
          <p className="text-muted">No passenger data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header bg-light">
        <h5 className="mb-0">
          <i className="fas fa-users me-2"></i>
          Passenger Records
        </h5>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>Booking Ref</th>
                <th>Flight No.</th>
                <th>Departure</th>
                <th>Download Status</th>
                <th>Parse Status</th>
                <th>Actions</th>
                <th>Review</th>
              </tr>
            </thead>
            <tbody>
              {passengers.map(passenger => (
                <tr key={passenger._id}>
                  <td>{passenger.firstName} {passenger.lastName}</td>
                  <td><code>{passenger.bookingReference}</code></td>
                  <td>{passenger.flightNumber}</td>
                  <td>{new Date(passenger.departureDate).toLocaleDateString()}</td>
                  <td>
                    <StatusBadge status={passenger.downloadStatus} type="download" />
                  </td>
                  <td>
                    <StatusBadge status={passenger.parseStatus} type="parse" />
                  </td>
                  <td>
                    <div className="btn-group btn-group-sm">
                      <button
                        className="btn btn-outline-primary"
                        onClick={() => onDownload(passenger._id)}
                        disabled={loadingStates[`download-${passenger._id}`]}
                      >
                        {loadingStates[`download-${passenger._id}`] ? (
                          <LoadingSpinner size="sm" text="" />
                        ) : (
                          <>
                            <i className="fas fa-download me-1"></i>
                            Download
                          </>
                        )}
                      </button>
                      <button
                        className="btn btn-outline-success"
                        onClick={() => onParse(passenger._id)}
                        disabled={
                          passenger.downloadStatus !== 'success' || 
                          loadingStates[`parse-${passenger._id}`]
                        }
                      >
                        {loadingStates[`parse-${passenger._id}`] ? (
                          <LoadingSpinner size="sm" text="" />
                        ) : (
                          <>
                            <i className="fas fa-cog me-1"></i>
                            Parse
                          </>
                        )}
                      </button>
                    </div>
                  </td>
                  <td>
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={passenger.needsReview || reviewedPassengers[passenger._id]}
                        onChange={() => handleReviewToggle(passenger._id)}
                      />
                    </div>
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

export default PassengerList;