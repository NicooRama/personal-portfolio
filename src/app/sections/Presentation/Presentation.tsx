import React from 'react';

import {Text} from "@/shared/components/Text/Text";
import colors from "@/css/colors.module.css";
import spacing from "@/css/spacing.module.css";
import {profile} from "@/app/core/profile/profile";

export const Presentation = () => {
    return (<div>
        <Text as={'h1'}
              align={'center'}
              size={'x3'}
              weight={'semiBold'}
              className={`${colors.foregroundPrimaryDarken}
                        ${spacing.marginBottomLg}
                      `}
        >
            Hi, I'm Nicolás Rama, a Developer from Argentina.
        </Text>
        <Text align={'center'}
              as={'p'}
              size={'md'}
              className={colors.foregroundPrimaryDarkest}
        >
            {profile.shortAboutMe}
        </Text>
    </div>)
};
