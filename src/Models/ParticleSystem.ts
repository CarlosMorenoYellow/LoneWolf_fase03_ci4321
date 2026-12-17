export type ParticleEffect = 'dust' | 'explosion' | 'smoke' | 'cannonSparks';

type Vec3 = [number, number, number];
type Color = readonly [number, number, number, number];

export type Particle = {
    effect: ParticleEffect;
    position: Vec3;
    velocity: Vec3;
    age: number;
    lifetime: number;
    startSize: number;
    endSize: number;
    startColor: Color;
    endColor: Color;
};

type ParticlePreset = {
    lifetime: readonly [number, number];
    size: readonly [number, number];
    endSize: readonly [number, number];
    spawnSpread: Vec3;
    gravity: Vec3;
    speed: readonly [number, number];
    startColor: Color;
    endColor: Color;
};

const PRESETS: Record<ParticleEffect, ParticlePreset> = {
  dust: {
    lifetime: [2, 3.5],
    size: [0.05, 0.1],
    endSize: [0.03, 0.07],
    spawnSpread: [20, 0.25, 20],
    gravity: [0, 0, 0],
    speed: [1.2, 2.4],
    startColor: [0.72, 0.62, 0.42, 0.38],
    endColor: [0.62, 0.53, 0.37, 0],
  },
  explosion: {
    lifetime: [0.35, 0.9],
    size: [0.08, 0.2],
    endSize: [0.01, 0.04],
    spawnSpread: [0.15, 0.15, 0.15],
    gravity: [0, -3, 0],
    speed: [1.5, 5],
    startColor: [1, 0.75, 0.15, 1],
    endColor: [0.85, 0.12, 0.02, 0],
  },
  smoke: {
    lifetime: [1.5, 3],
    size: [0.12, 0.25],
    endSize: [0.65, 1],
    spawnSpread: [0.25, 0.15, 0.25],
    gravity: [0, 0.25, 0],
    speed: [0.2, 0.8],
    startColor: [0.32, 0.34, 0.38, 0.5],
    endColor: [0.18, 0.2, 0.23, 0],
  },
  cannonSparks: {
    lifetime: [0.2, 0.6],
    size: [0.025, 0.07],
    endSize: [0.005, 0.02],
    spawnSpread: [0.04, 0.04, 0.04],
    gravity: [0, -9, 0],
    speed: [3, 7],
    startColor: [1, 0.8, 0.25, 1],
    endColor: [1, 0.2, 0.02, 0],
  },
};

function randomBetween(min: number, max: number): number {
    return min + Math.random() * (max - min);
}

function randomUnitVector(): Vec3 {
    const y = randomBetween(-1, 1);
    const angle = Math.random() * Math.PI * 2;
    const horizontal = Math.sqrt(1 - y * y);

    return [horizontal * Math.cos(angle), y, horizontal * Math.sin(angle)];
}

function normalizeDirection(direction: readonly [number,number, number]): Vec3 {
    const length = Math.hypot(direction[0], direction[1], direction[2]);

    if (length < 1e-8) return [0, 1, 0];

    return [direction[0] / length, direction[1] / length, direction[2] / length];
}

function createVelocity(
    effect: ParticleEffect, 
    preset: ParticlePreset, 
    direction: readonly [number,number, number]
    ): Vec3 {
    
    if (effect === 'dust') {
        const horizontalLength = Math.hypot(direction[0], direction[2]);
        const rightX = horizontalLength < 1e-8 ? 1 : direction[0] / horizontalLength;
        const rightZ = horizontalLength < 1e-8 ? 0 : direction[2] / horizontalLength;
        const sideX = -rightZ;
        const sideZ = rightX;
        const speed = randomBetween(preset.speed[0], preset.speed[1]);
        const spread = randomBetween(-0.15, 0.15);

        return [
            rightX * speed + sideX * spread,
            randomBetween(-0.08, 0.08),
            rightZ * speed + sideZ * spread,
        ];
    }

  if (effect === 'smoke') {
    return [
      randomBetween(-0.3, 0.3),
      randomBetween(0.2, 0.8),
      randomBetween(-0.3, 0.3),
    ];
  }

  const baseDirection = effect === 'explosion' ? randomUnitVector() : normalizeDirection(direction);
  const speed = randomBetween(preset.speed[0], preset.speed[1]);
  const scatter = effect === 'cannonSparks' ? 1.5 : 0;

  return [
    baseDirection[0] * speed + randomBetween(-scatter, scatter),
    baseDirection[1] * speed + randomBetween(-scatter, scatter),
    baseDirection[2] * speed + randomBetween(-scatter, scatter),
  ];
}

export class ParticleSystem {
    private readonly activeParticles: Particle[] = [];
    private readonly emissionRemainders = new Map<string, number>();

    constructor(private readonly maxParticles = 200) {
        if (!Number.isInteger(maxParticles) || maxParticles < 1) throw new RangeError('maxParticles debe ser positivo');
    }

    get particles(): readonly Particle[] {
        return this.activeParticles;
    }

    emitBurst(
        effect: ParticleEffect,
        origin: readonly [number, number, number],
        count: number,
        direction: readonly [number, number, number] = [0,1,0],
    ): number {
        if (!Number.isInteger(count) || count < 0) throw new RangeError('La cantidad de partículas debe ser un entero no negativo');
        if (!origin.every(Number.isFinite) || !direction.every(Number.isFinite)) throw new RangeError('La posición y dirección deben ser finitas');
        
        const preset = PRESETS[effect];
        const available = Math.max(0, this.maxParticles - this.activeParticles.length);
        const spawnCount = Math.min(count, available);

        for (let i = 0; i < spawnCount; i++) {
            this.activeParticles.push({
                effect,
                position: [
                    origin[0] + randomBetween(-preset.spawnSpread[0], preset.spawnSpread[0]),
                    origin[1] + randomBetween(-preset.spawnSpread[1], preset.spawnSpread[1]),
                    origin[2] + randomBetween(-preset.spawnSpread[2], preset.spawnSpread[2]),
                ],
                velocity: createVelocity(effect, preset, direction),
                age: 0,
                lifetime: randomBetween(preset.lifetime[0], preset.lifetime[1]),
                startSize: randomBetween(preset.size[0], preset.size[1]),
                endSize: randomBetween(preset.endSize[0], preset.endSize[1]),
                startColor: preset.startColor,
                endColor: preset.endColor,
            });
        }

        return spawnCount;
    }

    emitAtRate(
        emitterId: string,
        effect: ParticleEffect,
        origin: readonly [number, number, number],
        particlesPerSecond: number,
        dt: number,
        direction: readonly [number, number, number] = [0, 1, 0],
        ): number {
        
        if (!emitterId) throw new Error('El emisor necesita un identificador');
        if (!Number.isFinite(particlesPerSecond) || particlesPerSecond < 0) throw new RangeError('La tasa de emisión debe ser finita y no negativa');
    
        if (!Number.isFinite(dt) || dt < 0) throw new RangeError('dt debe ser finito y no negativo');

    const accumulated =
      (this.emissionRemainders.get(emitterId) ?? 0) + particlesPerSecond * dt;
    const count = Math.floor(accumulated);

    this.emissionRemainders.set(emitterId, accumulated - count);

    return this.emitBurst(effect, origin, count, direction);
  }

  stopEmitter(emitterId: string): void {
    this.emissionRemainders.delete(emitterId);
  }

  update(dt: number): void {
    if (!Number.isFinite(dt) || dt < 0) {
      throw new RangeError('dt debe ser finito y no negativo');
    }

    for (let i = this.activeParticles.length - 1; i >= 0; i--) {
      const particle = this.activeParticles[i];
      if (!particle) continue;

      particle.age += dt;
      const gravity = PRESETS[particle.effect].gravity;

      particle.velocity[0] += gravity[0] * dt;
      particle.velocity[1] += gravity[1] * dt;
      particle.velocity[2] += gravity[2] * dt;

      particle.position[0] += particle.velocity[0] * dt;
      particle.position[1] += particle.velocity[1] * dt;
      particle.position[2] += particle.velocity[2] * dt;

      if (particle.age >= particle.lifetime) {
        this.activeParticles.splice(i, 1);
      }
    }
  }

  clear(): void {
    this.activeParticles.length = 0;
    this.emissionRemainders.clear();
  }
}
