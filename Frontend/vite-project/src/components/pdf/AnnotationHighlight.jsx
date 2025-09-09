import React from "react";
import { Stage, Layer, Rect } from "react-konva";

const AnnotationHighlight = ({ width, height, bboxList }) => {
  return (
    <Stage width={width} height={height} style={{ position: "absolute", top: 0, left: 0 }}>
      <Layer>
        {bboxList.map((b, i) => (
          <Rect
            key={i}
            x={b.x1}
            y={b.y1}
            width={b.x2 - b.x1}
            height={b.y2 - b.y1}
            stroke="green"
            strokeWidth={2}
          />
        ))}
      </Layer>
    </Stage>
  );
};

export default AnnotationHighlight;
