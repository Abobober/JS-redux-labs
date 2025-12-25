import { createSlice, nanoid } from "@reduxjs/toolkit";

export const addBookingAsync = (booking) => (dispatch) => {
  setTimeout(() => {
    dispatch(addBooking({ ...booking, id: nanoid() }));
  }, 300);
};

const bookingsSlice = createSlice({
  name: "bookings",
  initialState: {
    list: []
  },
  reducers: {
    addBooking: (state, action) => {
      state.list.push(action.payload);
    },
    removeBooking: (state, action) => {
      state.list = state.list.filter((b) => b.id !== action.payload);
    },
    clearBookings: (state) => {
      state.list = [];
    },
    setBookings: (state, action) => {
      state.list = action.payload || [];
    },
    updateBooking: (state, action) => {
      const index = state.list.findIndex(b => b.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    }
  }
});

export const { addBooking, removeBooking, clearBookings, setBookings, updateBooking } = bookingsSlice.actions;
export default bookingsSlice.reducer;
