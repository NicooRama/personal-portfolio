import React from 'react';
import {Text} from "@/shared/components/Text/Text";
import colors from "@/css/colors.module.css";
import spacing from "@/css/spacing.module.css";

export interface SectionTitleProps {
    children: React.ReactNode;
    "data-testid"?: string;
}

export const SectionTitle = ({children, ...props}: SectionTitleProps) => {
    return (<Text align={'center'}
                  as={'h2'}
                  size={'x1'}
                  weight={'semiBold'}
                  className={`${colors.foregroundPrimaryDarkest} ${spacing.marginTopLg}`}
        {...props}
    >
        {children}
    </Text>)
};
