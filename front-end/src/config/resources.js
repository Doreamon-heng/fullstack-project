const toDateInput = (value) => {
  if (!value) {
    return '';
  }

  return new Date(value).toISOString().slice(0, 10);
};

export const resources = {
  rooms: {
    label: 'Rooms',
    icon: 'bi-door-open',
    endpoint: '/api/rooms',
    idField: 'roomNumber',
    fields: [
      { name: 'number', label: 'Room Number', required: true },
      { name: 'floor', label: 'Floor', required: true },
      { name: 'type', label: 'Type', required: true },
      { name: 'price', label: 'Price', type: 'number', required: true },
      { name: 'status', label: 'Status', required: true },
    ],
    columns: [
      { key: 'roomNumber', label: 'Room' },
      { key: 'floor', label: 'Floor' },
      { key: 'type', label: 'Type' },
      { key: 'price', label: 'Price', format: 'currency' },
      { key: 'status', label: 'Status', badge: true },
    ],
    toForm: (item) => ({
      id: item._id || item.roomNumber || '',
      number: item.roomNumber || '',
      floor: item.floor || '',
      type: item.type || '',
      price: item.price || '',
      status: item.status || '',
    }),
  },
  customers: {
    label: 'Customers',
    icon: 'bi-people',
    endpoint: '/api/customers',
    fields: [
      { name: 'name', label: 'Name', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'phone', label: 'Phone' },
      { name: 'national', label: 'Nationality' },
      { name: 'gender', label: 'Gender' },
    ],
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'phone', label: 'Phone' },
      { key: 'national', label: 'Nationality' },
      { key: 'gender', label: 'Gender', badge: true },
    ],
    toForm: (item) => ({
      id: item._id || '',
      name: item.name || '',
      email: item.email || '',
      phone: item.phone || '',
      national: item.national || '',
      gender: item.gender || '',
    }),
  },
  revenues: {
    label: 'Revenue',
    icon: 'bi-graph-up-arrow',
    endpoint: '/api/revenues',
    fields: [
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'amount', label: 'Amount', type: 'number', required: true },
    ],
    columns: [
      { key: 'date', label: 'Date', format: 'date' },
      { key: 'amount', label: 'Amount', format: 'currency' },
    ],
    toForm: (item) => ({
      id: item._id || '',
      date: toDateInput(item.date),
      amount: item.amount || '',
    }),
  },
  expenses: {
    label: 'Expenses',
    icon: 'bi-receipt',
    endpoint: '/api/expenses',
    fields: [
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'category', label: 'Category', required: true },
      { name: 'description', label: 'Description', required: true },
      { name: 'price', label: 'Price', type: 'number', required: true },
    ],
    columns: [
      { key: 'date', label: 'Date', format: 'date' },
      { key: 'category', label: 'Category', badge: true },
      { key: 'description', label: 'Description' },
      { key: 'price', label: 'Price', format: 'currency' },
    ],
    toForm: (item) => ({
      id: item._id || '',
      date: toDateInput(item.date),
      category: item.category || '',
      description: item.description || '',
      price: item.price || '',
    }),
  },
  payments: {
    label: 'Payments',
    icon: 'bi-credit-card',
    endpoint: '/api/payments',
    fields: [
      { name: 'date', label: 'ថ្ងៃ/ខែ', type: 'date', required: true },
      { name: 'amount', label: 'ចំនួនទឹកប្រាក់', type: 'number', required: true },
      {name: 'room', label: 'បន្ទប់', required: true},
      { name: 'method', label: 'ទូទាត់តាម', required: true },
      { name: 'status', label: 'ទូទាត់/មិនទាន់ទូទាត់', required: true },
    ],
    columns: [
      { key: 'date', label: 'ថ្ងៃ/ខែ', format: 'date' },
      { key: 'amount', label: 'ចំនួនទឹកប្រាក់', format: 'currency' },
      { key: 'room', label: 'បន្ទប់' },
      { key: 'method', label: 'ទូទាត់តាម' },
      { key: 'status', label: 'ទូទាត់/មិនទាន់ទូទាត់', badge: true },
    ],
    toForm: (item) => ({
      id: item._id || '',
      date: toDateInput(item.date),
      amount: item.amount || '',
      room: item.room || '',
      method: item.method || '',
      status: item.status || '',
    }),
  },
};
