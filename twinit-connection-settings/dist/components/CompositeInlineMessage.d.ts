type Props = {
    status?: 'CONNECTED' | 'CONNECTION FAILED' | 'CONNECTION PENDING';
    refreshStatus: () => Promise<void>;
    isStatusLoading: boolean;
};
declare const CompositeInlineMessage: ({ status, refreshStatus, isStatusLoading }: Props) => import("react/jsx-runtime").JSX.Element;
export default CompositeInlineMessage;
//# sourceMappingURL=CompositeInlineMessage.d.ts.map