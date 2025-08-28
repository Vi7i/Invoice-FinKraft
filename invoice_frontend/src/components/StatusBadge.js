import React from 'react';

const StatusBadge = ({ status, type, showIcon = true, showText = true, className = '' }) => {
  const getStatusConfig = () => {
    const statusConfigs = {
      pending: { 
        class: 'bg-secondary', 
        text: 'Pending',
        icon: 'fa-clock',
        tooltip: 'Operation is pending'
      },
      success: { 
        class: 'bg-success', 
        text: 'Success',
        icon: 'fa-check-circle',
        tooltip: 'Operation completed successfully'
      },
      not_found: { 
        class: 'bg-warning text-dark', 
        text: 'Not Found',
        icon: 'fa-exclamation-triangle',
        tooltip: 'Invoice not found for this passenger'
      },
      error: { 
        class: 'bg-danger', 
        text: 'Error',
        icon: 'fa-exclamation-circle',
        tooltip: 'An error occurred during the operation'
      }
    };

    return statusConfigs[status] || { 
      class: 'bg-secondary', 
      text: 'Unknown',
      icon: 'fa-question-circle',
      tooltip: 'Unknown status'
    };
  };

  const config = getStatusConfig();

  return (
    <span 
      className={`badge ${config.class} ${className} d-inline-flex align-items-center`}
      title={config.tooltip}
      style={{ cursor: 'help' }}
    >
      {showIcon && <i className={`fas ${config.icon} me-1`}></i>}
      {showText && (
        <>
          {type === 'download' ? 'Download: ' : 'Parse: '}
          {config.text}
        </>
      )}
    </span>
  );
};

// Default props for optional parameters
StatusBadge.defaultProps = {
  showIcon: true,
  showText: true,
  className: ''
};

export default StatusBadge;