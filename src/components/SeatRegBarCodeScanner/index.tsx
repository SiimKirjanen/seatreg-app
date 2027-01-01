import { BarcodeScanningResult } from 'expo-camera';
import React, { forwardRef } from 'react';

import { NatineBarCodeScanner } from './NatineBarCodeScanner';

export interface SeatRegBarCodeScannerRef {
  stop?: () => Promise<void>;
}

interface Props {
  onScan: (value: string) => void;
}

export const SeatRegBarCodeScanner = forwardRef<SeatRegBarCodeScannerRef, Props>(
  ({ onScan }, _ref) => (
    <NatineBarCodeScanner
      barCodeScanned={(scanningResults: BarcodeScanningResult) => {
        onScan(scanningResults.data);
      }}
    />
  )
);
