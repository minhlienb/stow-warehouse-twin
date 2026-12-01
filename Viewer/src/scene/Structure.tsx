import * as THREE from 'three';
import { AISLE_LEN, CASE_SIZE, DECK_CENTER_Z, DECK_Z0, STRUCT_W, SURFACE_LIFT } from './dimensions';
import { MATERIALS } from './materials';
import { LIFTS, LEVELS, PORTS } from './world';

const PLATE = new THREE.BoxGeometry(STRUCT_W + 0.5, 0.12, AISLE_LEN - DECK_Z0 + 0.6);
const CHARGE = new THREE.BoxGeometry(0.5, 0.02, 0.5);
const LIFT_POST = new THREE.BoxGeometry(0.1, 1, 0.1);
const LIFT_PLATFORM = new THREE.BoxGeometry(1, 0.08, 1);
const INBOUND_BODY = new THREE.BoxGeometry(1.6, 0.6, 1.5);
const PALLET_PAD = new THREE.BoxGeometry(1.8, 0.4, 1.6);
const PORT_CASE = new THREE.BoxGeometry(CASE_SIZE.w, CASE_SIZE.h, CASE_SIZE.d);

const PLATE_CENTER_Z = (DECK_Z0 + AISLE_LEN) / 2;
const CASE_STEP = CASE_SIZE.w + 0.03;

/** Level floor plates that double as transfer decks, plus charge plates. */
export function Decks() {
  return (
    <group>
      {LEVELS.map((level) => (
        <group key={level.id}>
          <mesh geometry={PLATE} material={MATERIALS.deckPlate} position={[0, level.y - 0.06, PLATE_CENTER_Z]} receiveShadow />
          {[-3, -1, 1, 3].map((slot) => (
            <mesh
              key={slot}
              geometry={CHARGE}
              material={MATERIALS.charge}
              position={[slot * 1.4, level.y + SURFACE_LIFT, DECK_CENTER_Z]}
            />
          ))}
        </group>
      ))}
    </group>
  );
}

/** Bank of elevators connecting the levels, standing past the deck. */
export function Lifts() {
  return (
    <group>
      {LIFTS.map((lift) => (
        <group key={lift.id} position={[lift.x, 0, lift.z]}>
          {[
            [-0.45, -0.45],
            [0.45, -0.45],
            [-0.45, 0.45],
            [0.45, 0.45],
          ].map(([px, pz]) => (
            <mesh
              key={`${px}-${pz}`}
              geometry={LIFT_POST}
              material={MATERIALS.frame}
              position={[px, lift.height / 2, pz]}
              scale={[1, lift.height, 1]}
              castShadow
            />
          ))}
          <mesh geometry={LIFT_PLATFORM} material={MATERIALS.deckPlate} position={[0, lift.platformY, 0]} castShadow />
          {lift.loaded && (
            <mesh
              geometry={PORT_CASE}
              material={MATERIALS.caseKraft}
              position={[0, lift.platformY + 0.04 + CASE_SIZE.h / 2, 0]}
              castShadow
            />
          )}
        </group>
      ))}
    </group>
  );
}

/** Singulation cell: a queue of native cases waiting to enter the grid. */
function InboundCell({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh geometry={INBOUND_BODY} material={MATERIALS.port} position={[0, 0.3, 0]} castShadow receiveShadow />
      {[-1, 0, 1].map((slot) => (
        <mesh
          key={slot}
          geometry={PORT_CASE}
          material={MATERIALS.caseKraft}
          position={[slot * CASE_STEP, 0.6 + CASE_SIZE.h / 2, 0]}
          castShadow
        />
      ))}
    </group>
  );
}

/** Pallet-build station: a three-high so-and-so layer stack ready to ship. */
function OutboundStation({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh geometry={PALLET_PAD} material={MATERIALS.port} position={[0, 0.2, 0]} castShadow receiveShadow />
      {[0, 1, 2].flatMap((layer) =>
        [-1, 0, 1].map((slot) => (
          <mesh
            key={`${layer}-${slot}`}
            geometry={PORT_CASE}
            material={MATERIALS.caseKraft}
            position={[slot * CASE_STEP, 0.4 + CASE_SIZE.h * (layer + 0.5), layer % 2 === 0 ? 0.28 : -0.28]}
            castShadow
          />
        )),
      )}
    </group>
  );
}

export function Ports() {
  return (
    <group>
      {PORTS.map((port) =>
        port.kind === 'inbound' ? (
          <InboundCell key={port.id} x={port.x} z={port.z} />
        ) : (
          <OutboundStation key={port.id} x={port.x} z={port.z} />
        ),
      )}
    </group>
  );
}
