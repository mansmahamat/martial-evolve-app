import React from 'react';
import { View } from 'react-native';
import Svg, { Rect, Ellipse, Line, G } from 'react-native-svg';
import { Center, Text, VStack } from '../ui';


const BJJBeltVisual = ({ belt, stripes, size = 200, showLabel = true }: { belt: string, stripes: number, size: number, showLabel: boolean }) => {
  // Belt color mappings
  const beltColors = {
    "White": "#f8fafc",
    "Blue": "#2563eb",
    "Purple": "#7c3aed",
    "Brown": "#92400e",
    "Black": "#1f2937"
  };

  // Get stripe color based on belt
  const getStripeColor = (beltType: string) => {
    // white belt black stripes
    if (beltType === "White" && stripes > 0) {
      return "#1f2937";
    }
    return beltType === "Black" ? "#ef4444" : "#ffffff"; // Red for black belt, white for others
  };

  const beltColor = beltColors[belt as keyof typeof beltColors] ?? "#6b7280";
  const stripeColor = getStripeColor(belt);
  
  // Scale factor for responsive sizing
  const scale = size / 200;
  const width = size;
  const height = 60 * scale;

  return (
    <Center>
      <VStack className="space-y-1 items-center">
        <Svg width={width} height={height} viewBox="0 0 200 60">
          {/* Belt background */}
          <Rect
            x="10"
            y="15"
            width="180"
            height="30"
            rx="15"
            ry="15"
            fill={beltColor}
            stroke={belt === "White" ? "#e5e7eb" : "transparent"}
            strokeWidth={belt === "White" ? "2" : "0"}
          />
          
          {/* Belt shadow for depth */}
          <Ellipse
            cx="100"
            cy="48"
            rx="90"
            ry="8"
            fill="rgba(0,0,0,0.1)"
          />
          
          {/* Stripes */}
          {stripes > 0 && [...Array(stripes)].map((_: unknown, index: number        ) => {
            const stripeX = 90 + (index - (stripes - 1) / 2) * 20;
            return (
              <G key={index}>
                {/* Stripe shadow */}
                <Rect
                  x={stripeX - 2}
                  y="18"
                  width="4"
                  height="25"
                  rx="2"
                  ry="2"
                  fill="rgba(0,0,0,0.2)"
                />
                {/* Main stripe */}
                <Rect
                  x={stripeX - 2}
                  y="17"
                  width="4"
                  height="25"
                  rx="2"
                  ry="2"
                  fill={stripeColor}
                  stroke="rgba(0,0,0,0.1)"
                  strokeWidth="0.5"
                />
                {/* Stripe highlight */}
                <Rect
                  x={stripeX - 1.5}
                  y="18"
                  width="1"
                  height="23"
                  rx="0.5"
                  ry="0.5"
                  fill="rgba(255,255,255,0.3)"
                />
              </G>
            );
          })}
          
          {/* Belt texture lines for realism */}
          <G opacity="0.1">
            <Line x1="15" y1="20" x2="185" y2="20" stroke="black" strokeWidth="0.5"/>
            <Line x1="15" y1="25" x2="185" y2="25" stroke="black" strokeWidth="0.3"/>
            <Line x1="15" y1="35" x2="185" y2="35" stroke="black" strokeWidth="0.3"/>
            <Line x1="15" y1="40" x2="185" y2="40" stroke="black" strokeWidth="0.5"/>
          </G>
          
          {/* Belt knot/tie ends */}
          <G>
            {/* Left end */}
            <Rect
              x="5"
              y="18"
              width="12"
              height="24"
              rx="6"
              ry="6"
              fill={beltColor}
              stroke={belt === "White" ? "#e5e7eb" : "transparent"}
              strokeWidth={belt === "White" ? "1" : "0"}
            />
            {/* Right end */}
            <Rect
              x="183"
              y="18"
              width="12"
              height="24"
              rx="6"
              ry="6"
              fill={beltColor}
              stroke={belt === "White" ? "#e5e7eb" : "transparent"}
              strokeWidth={belt === "White" ? "1" : "0"}
            />
          </G>
        </Svg>
        
        {/* Belt label */}
        {showLabel && (
          <VStack className="space-y-1 items-center">
            <Text className="text-sm font-medium text-gray-900">
              {belt} Belt
          </Text>
          {stripes > 0 && (
            <Text className="text-xs text-gray-600">
              {stripes} {stripes === 1 ? 'stripe' : 'stripes'}
                </Text>
            )}
          </VStack>
        )}
      </VStack>
    </Center>
  );
};

// Demo component showing all your belts
const BJJBeltShowcase = () => {
  const beltStats = [
    {"belt": "White", "date": "2013-03-14", "duration": "1.0 years", "stripes": 0},
    {"belt": "Blue", "date": "2014-03-14", "duration": "2.9 years", "stripes": 2},
    {"belt": "Purple", "date": "2017-01-22", "duration": "7.0 years", "stripes": 3},
    {"belt": "Brown", "date": "2024-01-05", "duration": "1.0 years", "stripes": 2},
    {"belt": "Black", "date": "2025-01-08", "duration": "current belt", "stripes": 0}
  ];

  return (
    <VStack className="space-y-6 p-6 bg-white flex-1">
      {/* Header */}
      <VStack className="space-y-1 items-center">
        <Text className="text-2xl font-bold text-gray-900">
          BJJ Belt Collection
        </Text>
        <Text className="text-sm text-gray-600 text-center">
          Visual representation with authentic stripe colors
        </Text>
      </VStack>
      
      {/* Belt Grid */}
      <VStack className="space-y-4">
        {beltStats.map((beltData, index) => (
          <Center key={index}>
            <VStack 
              className="space-y-2 bg-gray-50 p-4 rounded-2xl items-center w-full max-w-80"
            >
              <BJJBeltVisual 
                belt={beltData.belt} 
                stripes={beltData.stripes}
                size={180}
                showLabel={false}
              />
              <VStack className="space-y-1 items-center">
                <Text className="text-sm text-gray-600">
                  {new Date(beltData.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short'
                  })}
                </Text>
                <Text className="text-xs text-gray-500">
                  {beltData.duration}
                </Text>
              </VStack>
            </VStack>
          </Center>
        ))}
      </VStack>
      
      {/* Color legend */}
      <VStack className="space-y-2 bg-blue-50 p-4 rounded-xl">
        <Text className="text-sm font-semibold text-gray-900">
          Stripe Colors:
        </Text>
        <VStack className="space-y-1">
          <Text className="text-xs text-gray-700">
            • White stripes: Blue, Purple, Brown belts
          </Text>
          <Text className="text-xs text-gray-700">
            • Red stripes: Black belt (traditional)
          </Text>
        </VStack>
      </VStack>
    </VStack>
  );
};

// Compact version for inline use
const CompactBJJBelt = ({ belt, stripes }: { belt: string, stripes: number }) => {
  const beltColors = {
    "White": "#f8fafc",
    "Blue": "#2563eb", 
    "Purple": "#7c3aed",
    "Brown": "#92400e",
    "Black": "#1f2937"
  };

    const beltColor = beltColors[belt as keyof typeof beltColors] ?? "#6b7280";
  const stripeColor = belt === "Black" ? "#ef4444" : "#ffffff";

  return (
    <View style={{ alignItems: 'center' }}>
      <Svg width={120} height={36} viewBox="0 0 200 60">
        <Rect
          x="10" y="15" width="180" height="30" rx="15" ry="15"
          fill={beltColor}
          stroke={belt === "White" ? "#e5e7eb" : "transparent"}
          strokeWidth={belt === "White" ? "2" : "0"}
        />
        {stripes > 0 && [...Array(stripes)].map((_: unknown, index: number) => {
          const stripeX = 90 + (index - (stripes - 1) / 2) * 20;
          return (
            <Rect
              key={index}
              x={stripeX - 2} y="17" width="4" height="25" rx="2" ry="2"
              fill={stripeColor}
            />
          );
        })}
      </Svg>
    </View>
  );
};

export default BJJBeltVisual;
export { BJJBeltShowcase, CompactBJJBelt };