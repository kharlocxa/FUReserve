import axios from 'axios'; 

export function storeExpenses(expenses) {
  return axios.post('https://fureserve-79b73-default-rtdb.asia-southeast1.firebasedatabase.app/expenses.json', expenses);
}