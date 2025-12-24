import React, { useState } from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Separator } from 'tamagui';

type CardListingProps = {
    imageUrl?: string;
    title: string;
    desc: string;
    room?: string;
    address: string;
    dietRest?: string[];
    fixedCost?: string;
    costDown?: number;
    costUp?: number;
    timeStart: string;
    timeEnd: string;
    club?: string;
};

export const CardListing = ({ imageUrl = 'https://via.placeholder.com/150', title, desc, room, address, dietRest, fixedCost, costDown, costUp, timeStart, timeEnd, club }: CardListingProps) => {
    const [isSelected, setIsSelected] = useState(false);
    const [cardHeight, setCardHeight] = useState<number | undefined>(undefined);

    const handleNotificationsPress = () => {
        console.log('Notifications pressed');
    };

    const handleMoreOptionsPress = () => {
        setIsSelected(!isSelected);
    };

    const handleLayout = (event: any) => {
        if (!isSelected && !cardHeight) {
            const { height } = event.nativeEvent.layout;
            setCardHeight(height);
        }
    };

    return (
        <View
            className={`rounded-2xl p-4 my-3 mx-4 flex-row overflow-hidden shadow-lg ${isSelected ? 'bg-white' : 'bg-black'
                }`}
            onLayout={handleLayout}
            style={{
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 3,
                ...(cardHeight && { height: cardHeight }),
            }}
        >
            {!isSelected ? (
                <>
                    {/* Left side - Image with overlay */}
                    <View className="relative w-[130px] h-[150px] rounded-2xl overflow-hidden">
                        <Image
                            source={{ uri: imageUrl }}
                            className="absolute w-full h-full"
                            resizeMode="cover"
                        />
                        {/* Overlays container */}
                        <View className="flex-1 flex-col justify-between items-center">
                            {/* Price overlay at top */}
                            <View className="bg-white px-2 py-1 rounded-b-lg">
                                {fixedCost ? (
                                    <Text className="text-black text-sm font-semibold">{fixedCost}</Text>
                                ) : costDown && costUp ? (
                                    <Text className="text-black text-sm font-semibold">${costDown} - ${costUp}</Text>
                                ) : (
                                    <Text className="text-black text-sm font-semibold">N/A</Text>
                                )}
                            </View>
                            {/* Time overlay at bottom */}
                            <View className="bg-white px-2 py-1 rounded-t-lg">
                                <Text className="text-black text-sm font-semibold">{timeStart} - {timeEnd}</Text>
                            </View>
                        </View>
                    </View>

                    {/* Middle - Content */}
                    <View className="flex-1 ml-3">
                        <Text
                            className="text-2xl font-bold mb-2 text-white"
                            numberOfLines={2}
                        >
                            {title}
                        </Text>

                        {room && (
                            <View className="flex-row items-center mt-1">
                                <Ionicons
                                    name="business-outline"
                                    size={16}
                                    color="#ffffff"
                                />
                                <Text className="text-sm ml-1 text-white/70">
                                    {room}
                                </Text>
                            </View>
                        )}
                        {address && (
                            <View className="flex-row items-center mt-1">
                                <Ionicons
                                    name="location-outline"
                                    size={16}
                                    color="#ffffff"
                                />
                                <Text className="text-sm ml-1 text-white/70">
                                    {address}
                                </Text>
                            </View>
                        )}

                        <View className="my-3">
                            <Separator />
                        </View>

                        <Text
                            className="text-sm mb-2 text-white/80"
                            numberOfLines={3}
                        >
                            {desc}
                        </Text>
{/* 
                        {dietRest && (
                            <Text className="text-xs mt-1 text-white/60">
                                {dietRest.join(', ')}
                            </Text>
                        )} */}
                    </View>
                </>
            ) : (
                /* Selected state - Simplified view */
                <View className="flex-1" style={{ minHeight: 150 }}>
                    <Text
                        className="text-2xl font-bold mb-3 text-gray-900"
                        numberOfLines={2}
                    >
                        {title}
                    </Text>

                    <Text
                        className="text-sm mb-3 text-gray-700"
                        numberOfLines={5}
                    >
                        {desc}
                    </Text>

                    {dietRest && (
                        <Text className="text-xs text-gray-500">
                            {dietRest.join(', ')}
                        </Text>
                    )}
                </View>
            )}

            {/* Right side - Icons column */}
            <View className="flex-col justify-start items-center ml-2">
                <Pressable onPress={handleNotificationsPress} className="mb-3 rounded-full bg-white p-2">
                    <Ionicons
                        name="notifications-outline"
                        size={24}
                        color={isSelected ? '#374151' : '#000000'}
                    />
                </Pressable>
                <Pressable onPress={handleMoreOptionsPress} className="mb-3 rounded-full bg-white p-2">
                    <Ionicons
                        name="ellipsis-horizontal"
                        size={24}
                        color={isSelected ? '#374151' : '#000000'}
                    />
                </Pressable>
            </View>
        </View>
    );
};

