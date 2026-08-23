import styled from "styled-components";

import NanHaiImage from "@/assets/nanhai.png";

const HbPointLegendPanel = styled.div<{ $label: string }>`
  position: absolute;
  right: 400px;
  z-index: 3;
  display: flex;
  align-items: stretch;
  gap: 28px;
  max-width: 3200px;
  pointer-events: none;
  ${(props) => ({
    right: props.$label === "棉纺丝路" ? "200px" : "200px",
    bottom: props.$label === "棉纺丝路" ? "-300px" : "-300px",
  })}
`;

const NanHaiImg = styled.img`
  width: 250px;
  height: 300px;
`;

export default function NanHaiLegend({ $label }: { $label: string }) {
  return (
    <HbPointLegendPanel $label={$label}>
      <NanHaiImg src={NanHaiImage}></NanHaiImg>
    </HbPointLegendPanel>
  );
}
