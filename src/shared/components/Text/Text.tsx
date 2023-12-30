import React from 'react';
import styles from './Text.module.css';
import {FontSize, FontWeight} from "@/shared/types";
import colors from '@/css/colors.module.css';

export interface TextProps {
    as?: any;
    children: any;
    align?: 'center' | 'left' | 'right';
    size?: FontSize;
    weight?: FontWeight;
    color?: string;
    "data-testid"?: string;
    className?: string;
}

export const Text = ({
                         as: Component = 'span',
                         size = 'sm',
                         weight = 'regular',
                         children,
                         align = 'left',
                         className,
                         color,
                         ...props
                     }: TextProps) => {
    return (<Component
        className={`
            ${styles.container}
            ${styles[size]}
            ${styles[weight]}
            ${styles[`text-${align}`]}
            ${colors[color as any]}
            ${styles.foregroundPrimaryNormal}
            ${className}
        `}
        data-testid={'text'}
        {...props}>{children}</Component>)
};
;
