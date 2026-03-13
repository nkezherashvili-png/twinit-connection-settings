export type InfoMessageAction = {
    text: string;
    href: string;
};
export type ConfigurationFormProps = {
    apiPaths: {
        get: string;
        save: string;
        delete: string;
        check: string;
    };
    apiKey: string;
    validateEmail?: (email: string) => boolean;
    labels: {
        formTitle?: string;
        firstFieldLabel: string;
        secondFieldLabel: string;
        firstFieldResponse: string;
        secondFieldResponse: string;
        firstFieldDescription: string;
        secondFieldDescription: string;
        firstFieldPlaceholder: string;
        secondFieldPlaceholder: string;
        editButton?: string;
        deleteButton?: string;
        cancelButton?: string;
        saveButton?: string;
        deleteModalTitle?: string;
        deleteModalDescription?: React.ReactNode;
    };
    infoMessage?: {
        title?: string;
        description?: string;
        appearance?: "information" | "warning" | "error" | "success" | "discovery";
        actions?: InfoMessageAction[];
    };
    links?: {
        tokenLink?: string;
    };
    emptyState?: {
        title?: string;
        description?: string;
        primaryActionText?: string;
        documentationLink?: string;
    };
};
export type Config = {
    firstFieldResponse?: string;
    secondFieldResponse?: string;
};
export type SaveResponse = {
    result: boolean;
    message: string;
};
export type StatusResponse = {
    result: boolean;
    message: string;
    status: string;
};
export type DeleteOperationResponse = {
    result: boolean;
    message: string;
};
//# sourceMappingURL=types.d.ts.map