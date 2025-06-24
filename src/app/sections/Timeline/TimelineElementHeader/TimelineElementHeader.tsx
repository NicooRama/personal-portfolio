'use client'
import React from 'react';

import styles from './TimelineElementHeader.module.css';
import {Text} from "@/shared/components/Text/Text";
import Image from "next/image";
import {CardTitle} from "@/app/components/CardTitle/CardTitle";

export interface TimelineElementHeaderProps {
    logo: string,
    title: string,
    description: string,
    "data-testid"?: string;
}

export const TimelineElementHeader = ({
                                          logo,
                                          title,
                                          description,
                                          ...props
                                      }: TimelineElementHeaderProps) => {
    return (<div className={styles.header}>
        <Image src={require(`../../../../../public/${logo}`)}
               alt={title}
               width={50}
               height={50}
               className={styles.logo}
               {...props}
        />
        <div className={styles.headerTitle}>
            <CardTitle>{title}</CardTitle>
            <Text as={'h4'}
                  size={'md'}
                  color={'foregroundGrayDarkest'}
            >{description}</Text>
        </div>
    </div>)
};
