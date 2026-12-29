// Pre-typed Redux hooks for components that read the deck-builder store
// (src/redux/store.ts), which is the store the app's Provider supplies.
// The hooks in src/app/hooks.ts stay typed against the counter/quotes store.
/* eslint-disable no-restricted-imports */
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "./store"

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
