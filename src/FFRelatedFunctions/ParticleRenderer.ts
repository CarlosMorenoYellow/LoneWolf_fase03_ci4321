import { mat3, mat4 } from 'gl-matrix';
import {
  ATTRIB,
  LIGHTING,
  TEXTURE_2D,
  TEXTURE_UNIT,
  createFixedFunction,
} from '../vendor/ff/ff';
import type { Particle } from '../Models/ParticleSystem';

type FF = ReturnType<typeof createFixedFunction>;

export type ParticleRenderer = {
  vao: WebGLVertexArrayObject;
  texture: WebGLTexture;
};

function createParticleTexture(gl: WebGL2RenderingContext): WebGLTexture {
  const size = 32;
  const pixels = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (x + 0.5) / size * 2 - 1;
      const dy = (y + 0.5) / size * 2 - 1;
      const distance = Math.hypot(dx, dy);
      const alpha = Math.max(0, Math.min(1, (1 - distance) / 0.35));
      const offset = (y * size + x) * 4;

      pixels[offset] = 255;
      pixels[offset + 1] = 255;
      pixels[offset + 2] = 255;
      pixels[offset + 3] = Math.round(alpha * alpha * 255);
    }
  }

  const texture = gl.createTexture();
  if (!texture) throw new Error('No se pudo crear la textura de partículas.');

  gl.activeTexture(gl.TEXTURE0 + TEXTURE_UNIT);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    size,
    size,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    pixels,
  );

  return texture;
}

export function createParticleRenderer(
  gl: WebGL2RenderingContext,
): ParticleRenderer {
  const vao = gl.createVertexArray();
  const vertexBuffer = gl.createBuffer();
  const indexBuffer = gl.createBuffer();

  if (!vao || !vertexBuffer || !indexBuffer) {
    throw new Error('No se pudo crear la geometría de partículas.');
  }

  // Posición XYZ, normal XYZ y coordenadas UV por vértice.
  const vertices = new Float32Array([
    -0.5, -0.5, 0, 0, 0, 1, 0, 0,
     0.5, -0.5, 0, 0, 0, 1, 1, 0,
     0.5,  0.5, 0, 0, 0, 1, 1, 1,
    -0.5,  0.5, 0, 0, 0, 1, 0, 1,
  ]);
  const indices = new Uint16Array([0, 1, 2, 0, 2, 3]);
  const stride = 8 * Float32Array.BYTES_PER_ELEMENT;

  gl.bindVertexArray(vao);

  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

  gl.enableVertexAttribArray(ATTRIB.POSITION);
  gl.vertexAttribPointer(ATTRIB.POSITION, 3, gl.FLOAT, false, stride, 0);

  gl.enableVertexAttribArray(ATTRIB.NORMAL);
  gl.vertexAttribPointer(
    ATTRIB.NORMAL,
    3,
    gl.FLOAT,
    false,
    stride,
    3 * Float32Array.BYTES_PER_ELEMENT,
  );

  gl.enableVertexAttribArray(ATTRIB.UV);
  gl.vertexAttribPointer(
    ATTRIB.UV,
    2,
    gl.FLOAT,
    false,
    stride,
    6 * Float32Array.BYTES_PER_ELEMENT,
  );

  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  gl.bindVertexArray(null);

  return { vao, texture: createParticleTexture(gl) };
}

export function drawParticles(
  gl: WebGL2RenderingContext,
  ff: FF,
  renderer: ParticleRenderer,
  particles: readonly Particle[],
  viewMatrix: mat4,
): void {
  if (particles.length === 0) return;

  const cameraWorld = mat4.create();
  if (!mat4.invert(cameraWorld, viewMatrix)) {
    throw new Error('No se pudo invertir la vista para orientar las partículas.');
  }

  // En espacio de vista, los objetos más lejanos tienen Z más negativo.
  const backToFront = [...particles].sort((a, b) => {
    const depthA =
      viewMatrix[2]! * a.position[0] +
      viewMatrix[6]! * a.position[1] +
      viewMatrix[10]! * a.position[2] +
      viewMatrix[14]!;
    const depthB =
      viewMatrix[2]! * b.position[0] +
      viewMatrix[6]! * b.position[1] +
      viewMatrix[10]! * b.position[2] +
      viewMatrix[14]!;

    return depthA - depthB;
  });

  const model = mat4.create();
  const normalMatrix = mat3.create();

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.depthMask(false);
  gl.disable(gl.CULL_FACE);

  ff.disable(LIGHTING);
  ff.enable(TEXTURE_2D);
  gl.activeTexture(gl.TEXTURE0 + TEXTURE_UNIT);
  gl.bindTexture(gl.TEXTURE_2D, renderer.texture);
  gl.bindVertexArray(renderer.vao);

  for (const particle of backToFront) {
    const progress = Math.max(0, Math.min(1, particle.age / particle.lifetime));
    const size = particle.startSize + (particle.endSize - particle.startSize) * progress;
    const color: readonly [number, number, number, number] = [
      particle.startColor[0] +
        (particle.endColor[0] - particle.startColor[0]) * progress,
      particle.startColor[1] +
        (particle.endColor[1] - particle.startColor[1]) * progress,
      particle.startColor[2] +
        (particle.endColor[2] - particle.startColor[2]) * progress,
      particle.startColor[3] +
        (particle.endColor[3] - particle.startColor[3]) * progress,
    ];

    // Usa la orientación de la cámara y reemplaza su posición por la de la partícula.
    mat4.copy(model, cameraWorld);
    model[12] = particle.position[0];
    model[13] = particle.position[1];
    model[14] = particle.position[2];
    mat4.scale(model, model, [size, size, 1]);

    ff.setColor(color);
    ff.setModelMatrix(model);
    ff.setNormalMatrix(mat3.normalFromMat4(normalMatrix, model));
    ff.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
  }

  gl.bindVertexArray(null);
  ff.disable(TEXTURE_2D);
  ff.enable(LIGHTING);
  gl.disable(gl.BLEND);
  gl.depthMask(true);
  gl.enable(gl.CULL_FACE);
}