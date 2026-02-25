import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ShiftResponseDto } from '@/features/pos/types';

interface ShiftStore {
    currentShift: ShiftResponseDto | null;
    isShiftOpen: boolean;
    setShift: (shift: ShiftResponseDto | null) => void;
    clearShift: () => void;
}

export const useShiftStore = create<ShiftStore>()(
    persist(
        (set) => ({
            currentShift: null,
            isShiftOpen: false,
            setShift: (shift) => set({ currentShift: shift, isShiftOpen: !!shift }),
            clearShift: () => set({ currentShift: null, isShiftOpen: false }),
        }),
        {
            name: 'shift-storage',
        }
    )
);
