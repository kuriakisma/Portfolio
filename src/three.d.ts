declare module 'three' {
  export interface Vector3Like {
    x: number;
    y: number;
    z: number;
    set(x: number, y: number, z: number): this;
  }

  export interface QuaternionLike {
    setFromRotationMatrix(matrix: Matrix4): this;
    normalize(): this;
  }

  export interface BufferAttributeLike {
    readonly count: number;
    getX(index: number): number;
    getY(index: number): number;
    getZ(index: number): number;
  }

  export class Color {
    readonly r: number;
    readonly g: number;
    readonly b: number;
    constructor(color: string | number);
  }

  export class Matrix4 {
    readonly elements: number[];
    makeRotationFromQuaternion(quaternion: QuaternionLike): this;
    setPosition(x: number, y: number, z: number): this;
  }

  export class Object3D {
    readonly position: Vector3Like;
    readonly rotation: { x: number; y: number; z: number };
    readonly quaternion: QuaternionLike;
    add(...objects: Object3D[]): this;
    remove(...objects: Object3D[]): this;
    updateMatrixWorld(force?: boolean): void;
  }

  export class Scene extends Object3D {}

  export class Group extends Object3D {
    attach(object: Object3D): this;
  }

  export class OrthographicCamera extends Object3D {
    left: number;
    right: number;
    top: number;
    bottom: number;
    constructor(
      left: number,
      right: number,
      top: number,
      bottom: number,
      near?: number,
      far?: number,
    );
    lookAt(x: number, y: number, z: number): void;
    updateProjectionMatrix(): void;
  }

  export interface WebGLRendererParameters {
    alpha?: boolean;
    antialias?: boolean;
    powerPreference?: 'default' | 'high-performance' | 'low-power';
  }

  export class WebGLRenderer {
    readonly domElement: HTMLCanvasElement;
    outputColorSpace: string;
    toneMapping: number;
    constructor(parameters?: WebGLRendererParameters);
    setPixelRatio(value: number): void;
    setSize(width: number, height: number, updateStyle?: boolean): void;
    setClearColor(color: number, alpha?: number): void;
    render(scene: Scene, camera: OrthographicCamera): void;
  }

  export const SRGBColorSpace: string;
  export const NoToneMapping: number;

  export class AmbientLight extends Object3D {
    constructor(color?: number | string, intensity?: number);
  }

  export class DirectionalLight extends Object3D {
    constructor(color?: number | string, intensity?: number);
  }

  export class Float32BufferAttribute {
    constructor(array: number[], itemSize: number);
  }

  export class BoxGeometry {
    constructor(width?: number, height?: number, depth?: number);
    clone(): BoxGeometry;
    clearGroups(): void;
    getAttribute(name: string): BufferAttributeLike;
    setAttribute(name: string, attribute: Float32BufferAttribute): this;
  }

  export interface MeshStandardMaterialParameters {
    color?: number | string;
    vertexColors?: boolean;
    roughness?: number;
    metalness?: number;
  }

  export class MeshStandardMaterial {
    constructor(parameters?: MeshStandardMaterialParameters);
  }

  export class Mesh extends Object3D {
    constructor(geometry: BoxGeometry, material: MeshStandardMaterial);
  }
}
