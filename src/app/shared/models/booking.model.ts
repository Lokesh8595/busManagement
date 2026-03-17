export interface Booking {
  id: number;
  code: string;
  route: string;
  date: string;
  passengerName: string;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
}

