
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

type IconSymbolProps = {
    name: string;
    size?: number;
    color?: string;
};

const iconMapping: Record<string, keyof typeof Ionicons.glyphMap> = {
    'house.fill': 'home',
    'paperplane.fill': 'paper-plane',
    'clock.fill': 'time',
    'person.crop.circle.fill': 'person-circle',
    'cart.fill': 'cart',
    'magnifyingglass': 'search',
    'heart.fill': 'heart',
    'star.fill': 'star',
    'location.fill': 'location',
    'bag.fill': 'bag',
    'fork.knife': 'restaurant',
    'creditcard.fill': 'card',
    'gearshape.fill': 'settings',
    'bell.fill': 'notifications',
    'chevron.right': 'chevron-forward',
    'chevron.left': 'chevron-back',
    'plus': 'add',
    'minus': 'remove',
    'trash.fill': 'trash',
    'checkmark': 'checkmark',
    'xmark': 'close',
};

export function IconSymbol({
                               name,
                               size = 24,
                               color = '#000000',
                           }: IconSymbolProps) {

    const iconName = iconMapping[name] ?? 'help-circle-outline';

    return (
        <Ionicons
            name={iconName}
            size={size}
            color={color}
        />
    );
}
