import React, { useState } from "react";
import { Stage, Layer, Rect } from "react-konva";

const MappingTool = ({ width, height, onAddBBox }) => {
  const [newRect, setNewRect] = useState(null);
  const [rectangles, setRectangles] = useState([]);

  const handleMouseDown = (e) => {
    const { x, y } = e.target.getStage().getPointerPosition();
    setNewRect({ x, y, width: 0, height: 0 });
  };

  const handleMouseMove = (e) => {
    if (!newRect) return;
    const { x, y } = e.target.getStage().getPointerPosition();
    setNewRect({ ...newRect, width: x - newRect.x, height: y - newRect.y });
  };

  const handleMouseUp = () => {
    if (newRect) {
      const rect = { ...newRect };
      setRectangles([...rectangles, rect]);
      onAddBBox && onAddBBox(rect);
      setNewRect(null);
    }
  };

  return (
    <Stage
      width={width}
      height={height}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      style={{ position: "absolute", top: 0, left: 0 }}
    >
      <Layer>
        {rectangles.map((r, i) => (
          <Rect
            key={i}
            x={r.x}
            y={r.y}
            width={r.width}
            height={r.height}
            stroke="red"
          />
        ))}
        {newRect && (
          <Rect
            x={newRect.x}
            y={newRect.y}
            width={newRect.width}
            height={newRect.height}
            stroke="blue"
          />
        )}
      </Layer>
    </Stage>
  );
};

export default MappingTool;
