'use client';

import { useEffect, useRef } from 'react';
import {
  Group,
  Image as KonvaImage,
  Line,
  Rect,
  Circle,
  Star,
  Path,
  Text as KonvaText,
} from 'react-konva';
import useImage from 'use-image';
import type Konva from 'konva';
import { STICKER_MAP } from '@/lib/assets/stickers';
import type { CanvasElement } from '@/types/card';

interface CanvasElementNodeProps {
  element: CanvasElement;
  isSelected: boolean;
  isEditingText: boolean;
  disableInteraction?: boolean;
  collaboratorSelection?: { name: string; color: string } | null;
  registerNode: (elementId: string, node: Konva.Node | null) => void;
  onSelect: () => void;
  onDoubleClickText: () => void;
  onPauseHistory: () => void;
  onResumeHistory: () => void;
  onChange: (patch: Partial<CanvasElement>) => void;
}

export function CanvasElementNode({
  element,
  isEditingText,
  disableInteraction = false,
  collaboratorSelection,
  registerNode,
  onSelect,
  onDoubleClickText,
  onPauseHistory,
  onResumeHistory,
  onChange,
}: CanvasElementNodeProps) {
  const nodeRef = useRef<Konva.Node | null>(null);

  const stickerAsset =
    element.type === 'sticker' && element.content.stickerId
      ? STICKER_MAP[element.content.stickerId]
      : undefined;

  const imgSrc =
    element.type === 'sticker'
      ? stickerAsset?.dataUri || element.content.imageUrl || ''
      : element.type === 'image' || element.type === 'frame'
        ? element.content.imageUrl || ''
        : '';

  const isDataUri = imgSrc.startsWith('data:');
  const [loadedImage] = useImage(
    imgSrc,
    isDataUri ? undefined : 'anonymous'
  );

  useEffect(() => {
    registerNode(element.elementId, nodeRef.current);
    return () => registerNode(element.elementId, null);
  }, [element.elementId, registerNode]);

  if (element.visible === false) return null;

  const commonProps = {
    x: element.x,
    y: element.y,
    rotation: element.rotation ?? 0,
    opacity: element.opacity ?? 1,
    listening: !disableInteraction,
    draggable: !element.locked && !isEditingText && !disableInteraction,
    onClick: (e: Konva.KonvaEventObject<MouseEvent>) => {
      if (disableInteraction) return;
      e.cancelBubble = true;
      onSelect();
    },
    onTap: (e: Konva.KonvaEventObject<Event>) => {
      if (disableInteraction) return;
      e.cancelBubble = true;
      onSelect();
    },
    onDragStart: () => {
      onSelect();
      onPauseHistory();
    },
    onDragEnd: (e: Konva.KonvaEventObject<DragEvent>) => {
      onChange({
        x: Math.round(e.target.x()),
        y: Math.round(e.target.y()),
      });
      onResumeHistory();
    },
    onTransformStart: () => {
      onPauseHistory();
    },
    onTransformEnd: (e: Konva.KonvaEventObject<Event>) => {
      const node = e.target;
      const sx = node.scaleX();
      const sy = node.scaleY();
      node.scaleX(1);
      node.scaleY(1);

      const nextWidth = Math.max(8, Math.round(element.width * sx));
      const nextHeight = Math.max(8, Math.round(element.height * sy));

      const patch: Partial<CanvasElement> = {
        x: Math.round(node.x()),
        y: Math.round(node.y()),
        width: nextWidth,
        height: nextHeight,
        rotation: Math.round(node.rotation()),
        scaleX: 1,
        scaleY: 1,
      };

      if (element.type === 'drawing' && element.content.points) {
        patch.content = {
          points: element.content.points.map((v, idx) =>
            Number((v * (idx % 2 === 0 ? sx : sy)).toFixed(1))
          ),
        };
      }

      onChange(patch);
      onResumeHistory();
    },
  };

  const partnerRing = collaboratorSelection ? (
    <Rect
      x={-4}
      y={-4}
      width={element.width + 8}
      height={element.height + 8}
      stroke={collaboratorSelection.color}
      strokeWidth={2}
      dash={[6, 4]}
      listening={false}
    />
  ) : null;

  if (element.type === 'text') {
    return (
      <Group
        ref={(n) => {
          nodeRef.current = n;
        }}
        {...commonProps}
        width={element.width}
        height={element.height}
        onDblClick={(e) => {
          e.cancelBubble = true;
          if (!element.locked) onDoubleClickText();
        }}
        onDblTap={(e) => {
          e.cancelBubble = true;
          if (!element.locked) onDoubleClickText();
        }}
      >
        {partnerRing}
        <KonvaText
          width={element.width}
          height={element.height}
          text={isEditingText ? '' : element.content.text || 'Double-click to edit'}
          fontFamily={element.style.fontFamily || 'Inter'}
          fontSize={element.style.fontSize || 28}
          fontStyle={
            [
              element.style.fontWeight === 'bold' ? 'bold' : '',
              element.style.fontStyle === 'italic' ? 'italic' : '',
            ]
              .filter(Boolean)
              .join(' ') || 'normal'
          }
          fill={element.style.fill || '#252525'}
          align={element.style.align || 'center'}
          lineHeight={element.style.lineHeight ?? 1.25}
          letterSpacing={element.style.letterSpacing ?? 0}
          wrap="word"
        />
      </Group>
    );
  }

  if (element.type === 'sticker' || element.type === 'image') {
    return (
      <Group
        ref={(n) => {
          nodeRef.current = n;
        }}
        {...commonProps}
        width={element.width}
        height={element.height}
      >
        {partnerRing}
        {loadedImage ? (
          <KonvaImage
            image={loadedImage}
            width={element.width}
            height={element.height}
            cornerRadius={element.style.cornerRadius ?? 0}
          />
        ) : (
          <Rect
            width={element.width}
            height={element.height}
            fill="#F5EBDC"
            stroke="#D6AD65"
            strokeWidth={1.5}
            dash={[4, 4]}
            cornerRadius={8}
          />
        )}
      </Group>
    );
  }

  if (element.type === 'frame') {
    const pad = 18;
    const footerSpace = element.content.caption ? 58 : 24;
    const innerW = Math.max(20, element.width - pad * 2);
    const innerH = Math.max(20, element.height - pad - footerSpace);

    return (
      <Group
        ref={(n) => {
          nodeRef.current = n;
        }}
        {...commonProps}
        width={element.width}
        height={element.height}
      >
        {partnerRing}
        <Rect
          width={element.width}
          height={element.height}
          fill={element.style.fill || '#FFFFFF'}
          stroke={element.style.stroke || '#D6AD65'}
          strokeWidth={element.style.strokeWidth ?? 2}
          cornerRadius={element.style.cornerRadius ?? 10}
          shadowColor={element.style.shadowColor || '#000000'}
          shadowBlur={element.style.shadowBlur ?? 14}
          shadowOpacity={element.style.shadowOpacity ?? 0.22}
        />
        {loadedImage ? (
          <KonvaImage
            x={pad}
            y={pad}
            image={loadedImage}
            width={innerW}
            height={innerH}
            cornerRadius={4}
          />
        ) : (
          <>
            <Rect
              x={pad}
              y={pad}
              width={innerW}
              height={innerH}
              fill="#F5EBDC"
              stroke="#D6AD65"
              strokeWidth={1.5}
              dash={[6, 4]}
              cornerRadius={4}
            />
            <KonvaText
              x={pad}
              y={pad + innerH / 2 - 12}
              width={innerW}
              text="Photo Frame"
              fontFamily="Inter"
              fontSize={16}
              fill="#5C5552"
              align="center"
            />
          </>
        )}
        {element.content.caption && (
          <KonvaText
            x={pad}
            y={element.height - footerSpace + 12}
            width={innerW}
            text={element.content.caption}
            fontFamily="Great Vibes"
            fontSize={26}
            fill="#7B2638"
            align="center"
          />
        )}
      </Group>
    );
  }

  if (element.type === 'drawing') {
    const strokeWidth = element.style.strokeWidth ?? 4;
    return (
      <Group
        ref={(n) => {
          nodeRef.current = n;
        }}
        {...commonProps}
        width={element.width}
        height={element.height}
      >
        {partnerRing}
        <Line
          points={element.content.points || []}
          stroke={element.style.stroke || '#7B2638'}
          strokeWidth={strokeWidth}
          lineCap="round"
          lineJoin="round"
          tension={0.45}
          dash={element.content.brushType === 'pencil' ? [1.5, 1] : undefined}
          hitStrokeWidth={Math.max(14, strokeWidth + 10)}
        />
      </Group>
    );
  }

  // Geometric & decorative shapes
  const shapeType = element.content.shapeType || 'rect';
  const rawFill = element.style.fill;
  const fill =
    rawFill === 'transparent' ? undefined : rawFill || '#D6AD65';
  const stroke = element.style.stroke || undefined;
  const strokeWidth = element.style.strokeWidth ?? 0;
  const w = element.width;
  const h = element.height;
  const borderColor = stroke || (rawFill !== 'transparent' ? rawFill : undefined) || '#D6AD65';

  return (
    <Group
      ref={(n) => {
        nodeRef.current = n;
      }}
      {...commonProps}
      width={w}
      height={h}
    >
      {partnerRing}
      {shapeType === 'circle' && (
        <Circle
          x={w / 2}
          y={h / 2}
          radius={Math.min(w, h) / 2}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          hitStrokeWidth={12}
        />
      )}
      {shapeType === 'rect' && (
        <Rect
          width={w}
          height={h}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          cornerRadius={element.style.cornerRadius ?? 12}
          hitStrokeWidth={12}
        />
      )}
      {shapeType === 'line' && (
        <Line
          points={[0, h / 2, w, h / 2]}
          stroke={stroke || rawFill || '#D6AD65'}
          strokeWidth={Math.max(strokeWidth || 4, 2)}
          lineCap="round"
          hitStrokeWidth={14}
        />
      )}
      {shapeType === 'star' && (
        <Star
          x={w / 2}
          y={h / 2}
          numPoints={5}
          innerRadius={Math.min(w, h) * 0.22}
          outerRadius={Math.min(w, h) * 0.48}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          hitStrokeWidth={12}
        />
      )}
      {shapeType === 'heart' && (
        <Path
          data="M50 86 C50 86 12 60 12 34 C12 20 23 12 35 12 C43 12 48 17 50 22 C52 17 57 12 65 12 C77 12 88 20 88 34 C88 60 50 86 50 86 Z"
          scaleX={w / 100}
          scaleY={h / 100}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeScaleEnabled={false}
          hitStrokeWidth={12}
        />
      )}
      {shapeType === 'triangle' && (
        <Line
          closed
          points={[w / 2, 0, w, h, 0, h]}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          lineJoin="round"
          hitStrokeWidth={12}
        />
      )}
      {shapeType === 'diamond' && (
        <Line
          closed
          points={[w / 2, 0, w, h / 2, w / 2, h, 0, h / 2]}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          lineJoin="round"
          hitStrokeWidth={12}
        />
      )}
      {shapeType === 'arch' && (
        <Path
          data="M 4 98 L 4 46 A 46 42 0 0 1 96 46 L 96 98 Z"
          scaleX={w / 100}
          scaleY={h / 100}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeScaleEnabled={false}
          hitStrokeWidth={12}
        />
      )}
      {shapeType === 'sparkle' && (
        <Path
          data="M50 2 L60 40 L98 50 L60 60 L50 98 L40 60 L2 50 L40 40 Z"
          scaleX={w / 100}
          scaleY={h / 100}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeScaleEnabled={false}
          hitStrokeWidth={12}
        />
      )}
      {shapeType === 'speech-bubble' && (
        <Path
          data="M12 8 H88 A10 10 0 0 1 98 18 V64 A10 10 0 0 1 88 74 H42 L20 94 L24 74 H12 A10 10 0 0 1 2 64 V18 A10 10 0 0 1 12 8 Z"
          scaleX={w / 100}
          scaleY={h / 100}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeScaleEnabled={false}
          hitStrokeWidth={12}
        />
      )}
      {shapeType === 'ribbon-banner' && (
        <Path
          data="M4 24 H20 V14 H80 V24 H96 L86 48 L96 74 H76 V64 H24 V74 H4 L14 48 Z"
          scaleX={w / 100}
          scaleY={h / 100}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeScaleEnabled={false}
          hitStrokeWidth={12}
        />
      )}
      {shapeType === 'arrow' && (
        <>
          <Line
            points={[4, h / 2, Math.max(8, w - 20), h / 2]}
            stroke={stroke || rawFill || '#7B2638'}
            strokeWidth={Math.max(strokeWidth || 5, 3)}
            lineCap="round"
            hitStrokeWidth={14}
          />
          <Line
            closed
            points={[
              w,
              h / 2,
              Math.max(4, w - 24),
              Math.max(0, h / 2 - 14),
              Math.max(4, w - 24),
              Math.min(h, h / 2 + 14),
            ]}
            fill={stroke || rawFill || '#7B2638'}
          />
        </>
      )}
      {shapeType === 'double-border' && (
        <>
          <Rect
            x={0}
            y={0}
            width={w}
            height={h}
            stroke={borderColor}
            strokeWidth={Math.max(2, strokeWidth)}
            cornerRadius={8}
            hitStrokeWidth={14}
          />
          <Rect
            x={12}
            y={12}
            width={Math.max(10, w - 24)}
            height={Math.max(10, h - 24)}
            stroke={borderColor}
            strokeWidth={1.5}
            cornerRadius={4}
            hitStrokeWidth={14}
          />
        </>
      )}
      {shapeType === 'dashed-border' && (
        <Rect
          x={0}
          y={0}
          width={w}
          height={h}
          stroke={borderColor}
          strokeWidth={Math.max(2, strokeWidth)}
          dash={[10, 7]}
          cornerRadius={12}
          hitStrokeWidth={14}
        />
      )}
    </Group>
  );
}
