import React from 'react';
import { Appearance } from '@atlaskit/modal-dialog';
type Props = {
    isOpen: boolean;
    closeModal: () => void;
    action: Function;
    title: string;
    cancelText: string;
    actionText: string;
    description?: React.ReactNode;
    appearance: Appearance;
};
declare const GenericModal: ({ isOpen, closeModal, action, title, description, cancelText, actionText, appearance, }: Props) => import("react/jsx-runtime").JSX.Element;
export default GenericModal;
//# sourceMappingURL=GenericModal.d.ts.map