const initialState = {
  products: [],
  orders: [],
};


export default function reducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_PRODUCT":
      return { ...state, products: [...state.products, action.payload] };
    case "ADD_ORDER":
      return { ...state, orders: [...state.orders, action.payload] };
    default:
      return state;
  }
}
