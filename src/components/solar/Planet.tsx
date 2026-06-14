import React, { useRef, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, Billboard, Html } from '@react-three/drei'
import * as THREE from 'three'
import { usePortfolio } from '../../hooks/usePortfolioContext'
import { Project } from '../../data/portfolioData'

interface PlanetProps {
  project: Project
}

function createPlanetMaterial(project: Project): THREE.ShaderMaterial {
  const color1 = new THREE.Color(project.color)
  const color2 = new THREE.Color(project.atmosphereColor)

  const typeConfigs: Record<string, { noiseScale: number; detail: number }> = {
    gas: { noiseScale: 1.5, detail: 8 },
    rocky: { noiseScale: 3.0, detail: 12 },
    ice: { noiseScale: 2.0, detail: 6 },
    lava: { noiseScale: 4.0, detail: 16 },
    ocean: { noiseScale: 1.8, detail: 10 },
  }

  const cfg = typeConfigs[project.planetType] || typeConfigs.rocky

  return new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      color1: { value: color1 },
      color2: { value: color2 },
      noiseScale: { value: cfg.noiseScale },
      detail: { value: cfg.detail },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vPosition;
      uniform float time;
      uniform float noiseScale;
      
      vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
      vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
      vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
      vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
      float snoise(vec3 v){
        const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
        vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
        vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;
        vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
        vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
        i=mod289(i);
        vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
        float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;
        vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
        vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
        vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
        vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
        vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
        vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
        vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
        p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
        vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
        return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
      }
      
      void main(){
        vUv=uv; vNormal=normal;
        vec3 pos=position;
        float disp=snoise(pos*noiseScale+time*0.1)*0.04;
        pos+=normal*disp;
        vPosition=pos;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
      }
    `,
    fragmentShader: `
      uniform float time;
      uniform vec3 color1;
      uniform vec3 color2;
      uniform float noiseScale;
      uniform float detail;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vPosition;
      
      vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
      vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
      vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
      vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
      float snoise(vec3 v){
        const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
        vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
        vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;
        vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
        vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
        i=mod289(i);
        vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
        float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;
        vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
        vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
        vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
        vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
        vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
        vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
        vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
        p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
        vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
        return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
      }
      
      void main(){
        float n1=snoise(vPosition*noiseScale+time*0.15)*0.5+0.5;
        float n2=snoise(vPosition*noiseScale*2.-time*0.2)*0.5+0.5;
        float n3=snoise(vPosition*noiseScale*4.+time*0.1)*0.5+0.5;
        float t=n1*0.5+n2*0.3+n3*0.2;
        
        vec3 col=mix(color2,color1,t);
        
        // Lighting
        vec3 lightDir=normalize(vec3(-1.,0.5,-0.5));
        float diff=max(dot(normalize(vNormal),lightDir),0.)*0.7+0.3;
        col*=diff;
        
        // Atmosphere edge
        float rim=1.-max(dot(normalize(vNormal),vec3(0.,0.,1.)),0.);
        col+=color1*pow(rim,3.)*0.5;
        
        gl_FragColor=vec4(col,1.);
      }
    `,
  })
}

export default function Planet({ project }: PlanetProps) {
  const { hoveredId, setHovered, openProject } = usePortfolio()
  const orbitRef = useRef<THREE.Group>(null!)
  const planetRef = useRef<THREE.Group>(null!)
  const glowRef = useRef<THREE.Mesh>(null!)
  const isHovered = hoveredId === project.id
  const angleRef = useRef(Math.random() * Math.PI * 2)

  const planetMaterial = useMemo(() => createPlanetMaterial(project), [project])

  const atmosphereMaterial = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      color: { value: new THREE.Color(project.glowColor) },
      time: { value: 0 },
    },
    vertexShader: `
      varying vec3 vNormal;
      void main(){
        vNormal=normalize(normalMatrix*normal);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
    fragmentShader: `
      uniform vec3 color;
      uniform float time;
      varying vec3 vNormal;
      void main(){
        float rim=1.-abs(dot(vNormal,vec3(0.,0.,1.)));
        float alpha=pow(rim,2.)*0.9;
        gl_FragColor=vec4(color,alpha);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
    depthWrite: false,
  }), [project.glowColor])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    angleRef.current += project.orbitSpeed * 0.005

    if (orbitRef.current) {
      orbitRef.current.position.x = Math.cos(angleRef.current) * project.orbitRadius
      orbitRef.current.position.z = Math.sin(angleRef.current) * project.orbitRadius
    }

    if (planetRef.current) {
      planetRef.current.rotation.y = t * 0.3
    }

    if (planetMaterial.uniforms) {
      planetMaterial.uniforms.time.value = t
    }
    if (atmosphereMaterial.uniforms) {
      atmosphereMaterial.uniforms.time.value = t
    }

    if (glowRef.current) {
      const targetScale = isHovered ? 1.6 : 1.3
      glowRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.08
      )
    }
  })

  return (
    <group ref={orbitRef}>
      <group
        onPointerOver={() => setHovered(project.id)}
        onPointerOut={() => setHovered(null)}
        onClick={() => openProject(project.id)}
      >
        {/* Planet body */}
        <group ref={planetRef}>
          <Sphere args={[project.size, 48, 48]}>
            <primitive object={planetMaterial} attach="material" />
          </Sphere>

          {/* Atmosphere */}
          <Sphere args={[project.size * 1.12, 32, 32]}>
            <primitive object={atmosphereMaterial} attach="material" />
          </Sphere>
        </group>

        {/* Glow orb */}
        <Sphere ref={glowRef} args={[project.size * 1.3, 16, 16]}>
          <meshBasicMaterial
            color={project.glowColor}
            transparent
            opacity={isHovered ? 0.25 : 0.08}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </Sphere>

        {/* Point light from planet */}
        <pointLight
          color={project.glowColor}
          intensity={isHovered ? 1.2 : 0.4}
          distance={project.size * 8}
          decay={2}
        />

        {/* Label — always visible HTML overlay */}
        <Html
          position={[0, project.size + 0.7, 0]}
          center
          distanceFactor={12}
          zIndexRange={[0, 10]}
        >
          <div style={{
            color: isHovered ? '#ffffff' : project.color,
            fontFamily: 'Orbitron, Courier New, monospace',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            textShadow: `0 0 8px ${project.glowColor}, 0 0 2px #000`,
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            opacity: isHovered ? 1 : 0.85,
            transition: 'color 0.2s, opacity 0.2s',
          }}>
            {project.name}
          </div>
        </Html>
      </group>
    </group>
  )
}
