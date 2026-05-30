export const formatCurrency = (value) => {
  const number = Number(value || 0);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(number);
};

export const formatDate = (value) => {
  if (!value) {
    return '-';
  }

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  }).format(new Date(value));
};

export const formatCell = (value, format) => {
  if (format === 'currency') {
    return formatCurrency(value);
  }

  if (format === 'date') {
    return formatDate(value);
  }

  return value || '-';
};
