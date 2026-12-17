import { createCube } from './Cube';
import { createTriangularPrism } from './TriangularPrism';
import { createMesh } from '../FFRelatedFunctions/functions';
import type { TankPart } from './TankModel';

export type ShipModel = {
  parts: TankPart[];
  origin: readonly [number, number, number];
  boundingRadius: number;
};

const DARK_GRAY = [0.55, 0.55, 0.55, 1] as const;

export function createShipModel(
  gl: WebGL2RenderingContext,
  chassisTexture: WebGLTexture,
): ShipModel {
    const mainBody = createMesh(gl, createCube(0.7, 0.7, 2.5, true));
    const head = createMesh(gl, createCube(0.6, 0.6, 0.6, true));
    const leg = createMesh(gl, createCube(0.1, 1, 0.1, true));
    const propulsor = createMesh(gl, createCube(0.15, 1, 0.4, true));
    const conector = createMesh(gl, createCube(1.4, 0.1, 0.3, true));
    const abovePropulsor = createMesh(gl, createTriangularPrism(0.4, 0.25, 0.6, false, true));
    const belowPropulsor1 = createMesh(gl, createTriangularPrism(0.15, 0.4, 0.4, false, true));
    const belowPropulsor2 = createMesh(gl, createTriangularPrism(0.10, 0.1, 0.4, false, true));
    const parts: TankPart[] = [
    {
        mesh: mainBody,
        position: [0, 2.8, 4],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: head,
        position: [0, 2.7, 5.3],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: conector,
        position: [0, 3.15, 5.101],
        scale: [1, 1, 1],
        color: [1, 1, 1, 1],
    },
    {
        mesh: conector,
        position: [0, 3.15, 2.89],
        scale: [1, 1, 1],
        color: [1, 1, 1, 1],
    },
    //der
    {
        mesh: propulsor,
        position: [0.7, 2.7, 2.89],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: abovePropulsor,
        position: [0.353, 3.2, 2.89],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: belowPropulsor1,
        position: [0.753, 2.2, 2.89],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: belowPropulsor2,
        position: [0.753, 2.5, 2.89],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: belowPropulsor2,
        position: [0.753, 2.9, 2.89],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: belowPropulsor2,
        position: [0.753, 2.7, 2.89],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: propulsor,
        position: [0.7, 2.7, 5.101],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: abovePropulsor,
        position: [0.353, 3.2, 5.101],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: belowPropulsor1,
        position: [0.753, 2.2, 5.101],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: belowPropulsor2,
        position: [0.753, 2.5, 5.101],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: belowPropulsor2,
        position: [0.753, 2.9, 5.101],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: belowPropulsor2,
        position: [0.753, 2.7, 5.101],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: leg,
        position: [0.35,2.5,3.1],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [0.35,2.5,3.3],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [0.35,2.5,3.5],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [0.35,2.5,3.7],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [0.35,2.5,3.9],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [0.35,2.5,4.1],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [0.35,2.5,4.3],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [0.35,2.5,4.5],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [0.35,2.5,4.7],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [0.35,2.5,4.9],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
//izq
    {
        mesh: abovePropulsor,
        position: [-0.353, 3.2, 2.89],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
        rotationY: Math.PI
    },
    {
        mesh: belowPropulsor1,
        position: [-0.753, 2.2, 2.89],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
        rotationY: Math.PI
    },
    {
        mesh: belowPropulsor2,
        position: [-0.753, 2.5, 2.89],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
        rotationY: Math.PI
    },
    {
        mesh: belowPropulsor2,
        position: [-0.753, 2.9, 2.89],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
        rotationY: Math.PI
    },
    {
        mesh: belowPropulsor2,
        position: [-0.753, 2.7, 2.89],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
        rotationY: Math.PI
    },
    {
        mesh: propulsor,
        position: [-0.7, 2.7, 2.89],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: abovePropulsor,
        position: [-0.353, 3.2, 5.101],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
        rotationY: Math.PI
    },
    {
        mesh: belowPropulsor1,
        position: [-0.753, 2.2, 5.101],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
        rotationY: Math.PI
    },
    {
        mesh: belowPropulsor2,
        position: [-0.753, 2.5, 5.101],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
        rotationY: Math.PI
    },
    {
        mesh: belowPropulsor2,
        position: [-0.753, 2.9, 5.101],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
        rotationY: Math.PI
    },
    {
        mesh: belowPropulsor2,
        position: [-0.753, 2.7, 5.101],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
        rotationY: Math.PI
    },
    {
        mesh: propulsor,
        position: [-0.7, 2.7, 5.101],
        scale: [1, 1, 1],
        color: [0.2, 0.8, 1, 1],
    },
    {
        mesh: leg,
        position: [-0.35,2.5,3.1],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [-0.35,2.5,3.3],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [-0.35,2.5,3.5],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [-0.35,2.5,3.7],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [-0.35,2.5,3.9],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [-0.35,2.5,4.1],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [-0.35,2.5,4.3],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [-0.35,2.5,4.5],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [-0.35,2.5,4.7],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
    {
        mesh: leg,
        position: [-0.35,2.5,4.9],
        scale: [1,1,1],
        color: [1,1,1,1],
    },
  ];

  return {
    parts: parts.map((part) => ({
      ...part,
      color: DARK_GRAY,
      texture: chassisTexture,
      usePartColorForTexture: true,
    })),
    origin: [0, 2.8, 4],
    boundingRadius: 1.6,
  };
}
