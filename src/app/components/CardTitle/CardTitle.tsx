import React from 'react';
import {Text} from "@/shared/components/Text/Text";

export interface CardTitleProps {
    children: React.ReactNode;
    "data-testid"?: string;
}

export const CardTitle = ({children, ...props}:CardTitleProps) => {
    return (<Text as={'h3'} weight={'semiBold'} size={'lg'} {...props}>{children}</Text>)
};
