import {
  AvailabilityOverride,
  WeeklyAvailability,
} from '../../domain/availability/types';
import { Booking } from '../../domain/booking/types';
import { User } from '../../domain/user/types';

export interface ScheduleDomainState {
  users: User[];
  weeklyAvailability: WeeklyAvailability[];
  availabilityOverrides: AvailabilityOverride[];
  bookings: Booking[];
}
