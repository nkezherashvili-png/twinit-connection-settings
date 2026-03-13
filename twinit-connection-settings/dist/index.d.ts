import * as react_jsx_runtime from 'react/jsx-runtime';

type InfoMessageAction = {
    text: string;
    href: string;
};
type ConfigurationFormProps = {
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

declare const ConfigurationForm: ({ apiPaths, apiKey, validateEmail, labels, infoMessage, links, emptyState }: ConfigurationFormProps) => react_jsx_runtime.JSX.Element;

//# sourceMappingURL=index.d.ts.map

export { ConfigurationForm as default };
