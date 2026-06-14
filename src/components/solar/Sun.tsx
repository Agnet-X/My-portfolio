import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, Billboard } from '@react-three/drei'
import * as THREE from 'three'
import { usePortfolio } from '../../hooks/usePortfolioContext'

export default function Sun() {
  const { hoveredId, setHovered, openSun } = usePortfolio()
  const sunRef = useRef<THREE.Mesh>(null!)
  const coronaRef = useRef<THREE.Mesh>(null!)
  const glowRef = useRef<THREE.Mesh>(null!)
  const corona2Ref = useRef<THREE.Mesh>(null!)
  const isHovered = hoveredId === 'sun'

  // Sun surface shader
  const sunMaterial = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      color1: { value: new THREE.Color('#FDB813') },
      color2: { value: new THREE.Color('#FF6B00') },
      color3: { value: new THREE.Color('#FF2200') },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vPosition;
      uniform float time;
      
      // Simplex noise
      vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
      vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
      vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
      vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
      float snoise(vec3 v){
        const vec2 C=vec2(1./6.,1./3.);
        const vec4 D=vec4(0.,.5,1.,2.);
        vec3 i=floor(v+dot(v,C.yyy));
        vec3 x0=v-i+dot(i,C.xxx);
        vec3 g=step(x0.yzx,x0.xyz);
        vec3 l=1.-g;
        vec3 i1=min(g.xyz,l.zxy);
        vec3 i2=max(g.xyz,l.zxy);
        vec3 x1=x0-i1+C.xxx;
        vec3 x2=x0-i2+C.yyy;
        vec3 x3=x0-D.yyy;
        i=mod289(i);
        vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
        float n_=.142857142857;
        vec3 ns=n_*D.wyz-D.xzx;
        vec4 j=p-49.*floor(p*ns.z*ns.z);
        vec4 x_=floor(j*ns.z);
        vec4 y_=floor(j-7.*x_);
        vec4 x=x_*ns.x+ns.yyyy;
        vec4 y=y_*ns.x+ns.yyyy;
        vec4 h=1.-abs(x)-abs(y);
        vec4 b0=vec4(x.xy,y.xy);
        vec4 b1=vec4(x.zw,y.zw);
        vec4 s0=floor(b0)*2.+1.;
        vec4 s1=floor(b1)*2.+1.;
        vec4 sh=-step(h,vec4(0.));
        vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
        vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
        vec3 p0=vec3(a0.xy,h.x);
        vec3 p1=vec3(a0.zw,h.y);
        vec3 p2=vec3(a1.xy,h.z);
        vec3 p3=vec3(a1.zw,h.w);
        vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
        p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
        vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);
        m=m*m;
        return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
      }
      
      void main(){
        vUv=uv;
        vNormal=normal;
        vec3 pos=position;
        float n=snoise(pos*2.+time*0.3)*0.08;
        float n2=snoise(pos*4.-time*0.5)*0.04;
        pos+=normal*(n+n2);
        vPosition=pos;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
      }
    `,
    fragmentShader: `
      uniform float time;
      uniform vec3 color1;
      uniform vec3 color2;
      uniform vec3 color3;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vPosition;
      
      vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
      vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
      vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
      vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
      float snoise(vec3 v){
        const vec2 C=vec2(1./6.,1./3.);
        const vec4 D=vec4(0.,.5,1.,2.);
        vec3 i=floor(v+dot(v,C.yyy));
        vec3 x0=v-i+dot(i,C.xxx);
        vec3 g=step(x0.yzx,x0.xyz);
        vec3 l=1.-g;
        vec3 i1=min(g.xyz,l.zxy);
        vec3 i2=max(g.xyz,l.zxy);
        vec3 x1=x0-i1+C.xxx;
        vec3 x2=x0-i2+C.yyy;
        vec3 x3=x0-D.yyy;
        i=mod289(i);
        vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
        float n_=.142857142857;
        vec3 ns=n_*D.wyz-D.xzx;
        vec4 j=p-49.*floor(p*ns.z*ns.z);
        vec4 x_=floor(j*ns.z);
        vec4 y_=floor(j-7.*x_);
        vec4 x=x_*ns.x+ns.yyyy;
        vec4 y=y_*ns.x+ns.yyyy;
        vec4 h=1.-abs(x)-abs(y);
        vec4 b0=vec4(x.xy,y.xy);
        vec4 b1=vec4(x.zw,y.zw);
        vec4 s0=floor(b0)*2.+1.;
        vec4 s1=floor(b1)*2.+1.;
        vec4 sh=-step(h,vec4(0.));
        vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
        vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
        vec3 p0=vec3(a0.xy,h.x);
        vec3 p1=vec3(a0.zw,h.y);
        vec3 p2=vec3(a1.xy,h.z);
        vec3 p3=vec3(a1.zw,h.w);
        vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
        p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
        vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);
        m=m*m;
        return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
      }
      
      void main(){
        float n1=snoise(vPosition*3.+time*0.4)*0.5+0.5;
        float n2=snoise(vPosition*6.-time*0.6)*0.5+0.5;
        float n3=snoise(vPosition*12.+time*0.8)*0.5+0.5;
        
        float t=n1*0.5+n2*0.3+n3*0.2;
        
        vec3 col=mix(color1,color2,t);
        col=mix(col,color3,pow(t,3.)*0.5);
        
        // Edge brightening
        float edge=1.-dot(normalize(vNormal),vec3(0.,0.,1.));
        col+=color1*edge*0.3;
        
        // Hot spots
        float hotspot=pow(n3,4.)*2.;
        col+=vec3(1.,0.9,0.7)*hotspot*0.4;
        
        gl_FragColor=vec4(col,1.);
      }
    `,
  }), [])

  // Glow material
  const glowMaterial = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      color: { value: new THREE.Color('#FDB813') },
      intensity: { value: isHovered ? 1.5 : 1.0 },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPosition;
      void main(){
        vNormal=normalize(normalMatrix*normal);
        vPosition=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
    fragmentShader: `
      uniform vec3 color;
      uniform float time;
      uniform float intensity;
      varying vec3 vNormal;
      void main(){
        float rim=1.-abs(dot(vNormal,vec3(0.,0.,1.)));
        rim=pow(rim,1.5);
        float pulse=sin(time*2.)*0.15+0.85;
        float alpha=rim*intensity*pulse;
        gl_FragColor=vec4(color,alpha*0.8);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
    depthWrite: false,
  }), [isHovered])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (sunMaterial.uniforms) sunMaterial.uniforms.time.value = t
    if (glowMaterial.uniforms) {
      glowMaterial.uniforms.time.value = t
      glowMaterial.uniforms.intensity.value = isHovered ? 1.8 : 1.0
    }
    if (sunRef.current) sunRef.current.rotation.y = t * 0.1
    if (coronaRef.current) {
      coronaRef.current.rotation.z = t * 0.05
      coronaRef.current.scale.setScalar(1 + Math.sin(t * 1.5) * 0.03)
    }
    if (corona2Ref.current) {
      corona2Ref.current.rotation.z = -t * 0.03
      corona2Ref.current.scale.setScalar(1 + Math.cos(t * 2) * 0.04)
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(isHovered ? 1.15 : 1.0 + Math.sin(t * 0.8) * 0.02)
    }
  })

  return (
    <group
      onPointerOver={() => setHovered('sun')}
      onPointerOut={() => setHovered(null)}
      onClick={openSun}
    >
      {/* Core sun */}
      <Sphere ref={sunRef} args={[2, 64, 64]}>
        <primitive object={sunMaterial} attach="material" />
      </Sphere>

      {/* Inner glow */}
      <Sphere ref={glowRef} args={[2.4, 32, 32]}>
        <primitive object={glowMaterial} attach="material" />
      </Sphere>

      {/* Corona 1 */}
      <Sphere ref={coronaRef} args={[3.2, 32, 32]}>
        <meshBasicMaterial
          color="#FDB813"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </Sphere>

      {/* Corona 2 */}
      <Sphere ref={corona2Ref} args={[4.5, 32, 32]}>
        <meshBasicMaterial
          color="#FF6B00"
          transparent
          opacity={0.03}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </Sphere>

      {/* Outer glow */}
      <Sphere args={[6, 16, 16]}>
        <meshBasicMaterial
          color="#FDB813"
          transparent
          opacity={0.015}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </Sphere>

      {/* Point light at sun */}
      <pointLight color="#FDB813" intensity={isHovered ? 6 : 4} distance={100} decay={2} />
    </group>
  )
}
