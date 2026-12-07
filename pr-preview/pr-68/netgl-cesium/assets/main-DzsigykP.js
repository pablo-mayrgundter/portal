import{c as to,N as Pt,S as _a,C as We,F as ga,M as Mt,V as de,R as no,a as dt,w as fi,W as Hi,b as jt,d as at,L as rn,H as On,U as Vt,D as xt,B as Tt,e as cn,f as Fn,p as io,E as ro,g as Ke,P as $t,A as ao,h as zn,i as Ct,j as Dn,k as Ri,l as dn,m as fn,n as va,o as oo,q as Xt,r as Ln,s as so,t as lo,u as nn,O as co,v as fo,x as uo,y as po,z as ho,G as mo,I as _o,J as go,K as vo,Q as Eo,T as So,X as Mo,Y as To,Z as xo,_ as Ao,$ as Ro,a0 as bo,a1 as wo,a2 as Wn,a3 as Yt,a4 as gn,a5 as Co,a6 as sn,a7 as Po,a8 as Do,a9 as Lo,aa as yo,ab as Ea,ac as Uo,ad as Io,ae as No,af as bi,ag as He,ah as Oo,ai as Fo,aj as Bo,ak as Lt,al as wi,am as ln,an as ut,ao as Sa,ap as Ht,aq as wt,ar as yn,as as Ma,at as Ta,au as xa,av as hn,aw as Ho,ax as Go,ay as Vo,az as ko,aA as Aa,aB as Bt,aC as zo,aD as Wo,aE as Xo,aF as Ra,aG as Yo,aH as ba,aI as wa,aJ as Xn,aK as Yn,aL as Kn,aM as qn,aN as tt,aO as Gi,aP as Vi,aQ as ki,aR as zi,aS as Wi,aT as Xi,aU as Yi,aV as Ki,aW as qi,aX as $i,aY as Zi,aZ as ji,a_ as Qi,a$ as Ji,b0 as er,b1 as tr,b2 as nr,b3 as ir,b4 as rr,b5 as ar,b6 as or,b7 as sr,b8 as lr,b9 as cr,ba as dr,bb as fr,bc as ur,bd as pr,be as ui,bf as pi,bg as hi,bh as mi,bi as _i,bj as gi,bk as vi,bl as Ko,bm as hr,bn as qo,bo as wn,bp as $o,bq as mr,br as _r,bs as gr,bt as Ei,bu as Si,bv as Zo,bw as Ca,bx as jo,by as Bn,bz as Qo,bA as Jo,bB as Pa,bC as Ci,bD as vr,bE as Un,bF as Er,bG as Da,bH as un,bI as Qt,bJ as La,bK as Pi,bL as es,bM as ts,bN as ns,bO as Sr,bP as mt,bQ as is,bR as rs,bS as as,bT as os,bU as ss,bV as ls,bW as cs,bX as ds,bY as fs,bZ as us,b_ as ps,b$ as hs,c0 as ms,c1 as _s,c2 as gs,c3 as vs,c4 as Es,c5 as Ss,c6 as pn,c7 as ya,c8 as Gt,c9 as Ua,ca as In,cb as Ms,cc as Ts,cd as Mr,ce as Tr,cf as xr,cg as Ar,ch as xs,ci as As,cj as Rs,ck as bs,cl as Ia,cm as Nn,cn as Dt,co as Na,cp as ws,cq as Zt,cr as Kt,cs as Rr,ct as Cs,cu as Ps,cv as $n,cw as br,cx as Ds,cy as Ls,cz as ys}from"./protocol-BVgenI8g.js";function Oa(){let e=null,n=!1,t=null,i=null;function a(r,d){t(r,d),i=e.requestAnimationFrame(a)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(a),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Us(e){const n=new WeakMap;function t(l,v){const E=l.array,b=l.usage,S=E.byteLength,T=e.createBuffer();e.bindBuffer(v,T),e.bufferData(v,E,b),l.onUploadCallback();let x;if(E instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&E instanceof Float16Array)x=e.HALF_FLOAT;else if(E instanceof Uint16Array)l.isFloat16BufferAttribute?x=e.HALF_FLOAT:x=e.UNSIGNED_SHORT;else if(E instanceof Int16Array)x=e.SHORT;else if(E instanceof Uint32Array)x=e.UNSIGNED_INT;else if(E instanceof Int32Array)x=e.INT;else if(E instanceof Int8Array)x=e.BYTE;else if(E instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(E instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+E);return{buffer:T,type:x,bytesPerElement:E.BYTES_PER_ELEMENT,version:l.version,size:S}}function i(l,v,E){const b=v.array,S=v.updateRanges;if(e.bindBuffer(E,l),S.length===0)e.bufferSubData(E,0,b);else{S.sort((x,I)=>x.start-I.start);let T=0;for(let x=1;x<S.length;x++){const I=S[T],y=S[x];y.start<=I.start+I.count+1?I.count=Math.max(I.count,y.start+y.count-I.start):(++T,S[T]=y)}S.length=T+1;for(let x=0,I=S.length;x<I;x++){const y=S[x];e.bufferSubData(E,y.start*b.BYTES_PER_ELEMENT,b,y.start,y.count)}v.clearUpdateRanges()}v.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const v=n.get(l);v&&(e.deleteBuffer(v.buffer),n.delete(l))}function d(l,v){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const b=n.get(l);(!b||b.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const E=n.get(l);if(E===void 0)n.set(l,t(l,v));else if(E.version<l.version){if(E.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(E.buffer,l,v),E.version=l.version}}return{get:a,remove:r,update:d}}var Is=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ns=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Os=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gs=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Vs=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ks=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,zs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ws=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ys=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ks=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,qs=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$s=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Zs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,js=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Js=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,el=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nl=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,il=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rl=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,al=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ol=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ll=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dl="gl_FragColor = linearToOutputTexel( gl_FragColor );",fl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ul=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,pl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hl=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ml=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_l=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,El=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ml=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Al=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rl=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,bl=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,wl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cl=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dl=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ll=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yl=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ul=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Il=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ol=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,zl=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ql=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$l=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Zl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ql=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ec=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nc=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ic=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ac=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lc=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,cc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mc=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,_c=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,gc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,vc=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ec=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sc=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Mc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tc=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ac=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bc=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wc=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cc=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Pc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Uc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ic=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oc=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Gc=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vc=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,kc=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,zc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xc=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yc=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kc=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,qc=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$c=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zc=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jc=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Qc=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jc=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ed=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,td=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,id=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rd=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ad=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,od=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sd=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ld=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,fd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ud=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ne={alphahash_fragment:Is,alphahash_pars_fragment:Ns,alphamap_fragment:Os,alphamap_pars_fragment:Fs,alphatest_fragment:Bs,alphatest_pars_fragment:Hs,aomap_fragment:Gs,aomap_pars_fragment:Vs,batching_pars_vertex:ks,batching_vertex:zs,begin_vertex:Ws,beginnormal_vertex:Xs,bsdfs:Ys,iridescence_fragment:Ks,bumpmap_pars_fragment:qs,clipping_planes_fragment:$s,clipping_planes_pars_fragment:Zs,clipping_planes_pars_vertex:js,clipping_planes_vertex:Qs,color_fragment:Js,color_pars_fragment:el,color_pars_vertex:tl,color_vertex:nl,common:il,cube_uv_reflection_fragment:rl,defaultnormal_vertex:al,displacementmap_pars_vertex:ol,displacementmap_vertex:sl,emissivemap_fragment:ll,emissivemap_pars_fragment:cl,colorspace_fragment:dl,colorspace_pars_fragment:fl,envmap_fragment:ul,envmap_common_pars_fragment:pl,envmap_pars_fragment:hl,envmap_pars_vertex:ml,envmap_physical_pars_fragment:bl,envmap_vertex:_l,fog_vertex:gl,fog_pars_vertex:vl,fog_fragment:El,fog_pars_fragment:Sl,gradientmap_pars_fragment:Ml,lightmap_pars_fragment:Tl,lights_lambert_fragment:xl,lights_lambert_pars_fragment:Al,lights_pars_begin:Rl,lights_toon_fragment:wl,lights_toon_pars_fragment:Cl,lights_phong_fragment:Pl,lights_phong_pars_fragment:Dl,lights_physical_fragment:Ll,lights_physical_pars_fragment:yl,lights_fragment_begin:Ul,lights_fragment_maps:Il,lights_fragment_end:Nl,logdepthbuf_fragment:Ol,logdepthbuf_pars_fragment:Fl,logdepthbuf_pars_vertex:Bl,logdepthbuf_vertex:Hl,map_fragment:Gl,map_pars_fragment:Vl,map_particle_fragment:kl,map_particle_pars_fragment:zl,metalnessmap_fragment:Wl,metalnessmap_pars_fragment:Xl,morphinstance_vertex:Yl,morphcolor_vertex:Kl,morphnormal_vertex:ql,morphtarget_pars_vertex:$l,morphtarget_vertex:Zl,normal_fragment_begin:jl,normal_fragment_maps:Ql,normal_pars_fragment:Jl,normal_pars_vertex:ec,normal_vertex:tc,normalmap_pars_fragment:nc,clearcoat_normal_fragment_begin:ic,clearcoat_normal_fragment_maps:rc,clearcoat_pars_fragment:ac,iridescence_pars_fragment:oc,opaque_fragment:sc,packing:lc,premultiplied_alpha_fragment:cc,project_vertex:dc,dithering_fragment:fc,dithering_pars_fragment:uc,roughnessmap_fragment:pc,roughnessmap_pars_fragment:hc,shadowmap_pars_fragment:mc,shadowmap_pars_vertex:_c,shadowmap_vertex:gc,shadowmask_pars_fragment:vc,skinbase_vertex:Ec,skinning_pars_vertex:Sc,skinning_vertex:Mc,skinnormal_vertex:Tc,specularmap_fragment:xc,specularmap_pars_fragment:Ac,tonemapping_fragment:Rc,tonemapping_pars_fragment:bc,transmission_fragment:wc,transmission_pars_fragment:Cc,uv_pars_fragment:Pc,uv_pars_vertex:Dc,uv_vertex:Lc,worldpos_vertex:yc,background_vert:Uc,background_frag:Ic,backgroundCube_vert:Nc,backgroundCube_frag:Oc,cube_vert:Fc,cube_frag:Bc,depth_vert:Hc,depth_frag:Gc,distanceRGBA_vert:Vc,distanceRGBA_frag:kc,equirect_vert:zc,equirect_frag:Wc,linedashed_vert:Xc,linedashed_frag:Yc,meshbasic_vert:Kc,meshbasic_frag:qc,meshlambert_vert:$c,meshlambert_frag:Zc,meshmatcap_vert:jc,meshmatcap_frag:Qc,meshnormal_vert:Jc,meshnormal_frag:ed,meshphong_vert:td,meshphong_frag:nd,meshphysical_vert:id,meshphysical_frag:rd,meshtoon_vert:ad,meshtoon_frag:od,points_vert:sd,points_frag:ld,shadow_vert:cd,shadow_frag:dd,sprite_vert:fd,sprite_frag:ud},oe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Rt={basic:{uniforms:mt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:mt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new We(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:mt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:mt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:mt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new We(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:mt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:mt([oe.points,oe.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:mt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:mt([oe.common,oe.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:mt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:mt([oe.sprite,oe.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:mt([oe.common,oe.displacementmap,{referencePosition:{value:new de},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:mt([oe.lights,oe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Rt.physical={uniforms:mt([Rt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};const vn={r:0,b:0,g:0},It=new Un,pd=new Mt;function hd(e,n,t,i,a,r,d){const l=new We(0);let v=r===!0?0:1,E,b,S=null,T=0,x=null;function I(m){let _=m.isScene===!0?m.background:null;return _&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:n).get(_)),_}function y(m){let _=!1;const D=I(m);D===null?o(l,v):D&&D.isColor&&(o(D,1),_=!0);const A=e.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,d):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,d),(e.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function f(m,_){const D=I(_);D&&(D.isCubeTexture||D.mapping===Bn)?(b===void 0&&(b=new ut(new Ci(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:vr(Rt.backgroundCube.uniforms),vertexShader:Rt.backgroundCube.vertexShader,fragmentShader:Rt.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),b.geometry.deleteAttribute("normal"),b.geometry.deleteAttribute("uv"),b.onBeforeRender=function(A,L,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(b.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(b)),It.copy(_.backgroundRotation),It.x*=-1,It.y*=-1,It.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(It.y*=-1,It.z*=-1),b.material.uniforms.envMap.value=D,b.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,b.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,b.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,b.material.uniforms.backgroundRotation.value.setFromMatrix4(pd.makeRotationFromEuler(It)),b.material.toneMapped=at.getTransfer(D.colorSpace)!==tt,(S!==D||T!==D.version||x!==e.toneMapping)&&(b.material.needsUpdate=!0,S=D,T=D.version,x=e.toneMapping),b.layers.enableAll(),m.unshift(b,b.geometry,b.material,0,0,null)):D&&D.isTexture&&(E===void 0&&(E=new ut(new hn(2,2),new Lt({name:"BackgroundMaterial",uniforms:vr(Rt.background.uniforms),vertexShader:Rt.background.vertexShader,fragmentShader:Rt.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),E.geometry.deleteAttribute("normal"),Object.defineProperty(E.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(E)),E.material.uniforms.t2D.value=D,E.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,E.material.toneMapped=at.getTransfer(D.colorSpace)!==tt,D.matrixAutoUpdate===!0&&D.updateMatrix(),E.material.uniforms.uvTransform.value.copy(D.matrix),(S!==D||T!==D.version||x!==e.toneMapping)&&(E.material.needsUpdate=!0,S=D,T=D.version,x=e.toneMapping),E.layers.enableAll(),m.unshift(E,E.geometry,E.material,0,0,null))}function o(m,_){m.getRGB(vn,Pa(e)),i.buffers.color.setClear(vn.r,vn.g,vn.b,_,d)}function M(){b!==void 0&&(b.geometry.dispose(),b.material.dispose(),b=void 0),E!==void 0&&(E.geometry.dispose(),E.material.dispose(),E=void 0)}return{getClearColor:function(){return l},setClearColor:function(m,_=1){l.set(m),v=_,o(l,v)},getClearAlpha:function(){return v},setClearAlpha:function(m){v=m,o(l,v)},render:y,addToRenderList:f,dispose:M}}function md(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=T(null);let r=a,d=!1;function l(u,P,H,q,W){let $=!1;const X=S(q,H,P);r!==X&&(r=X,E(r.object)),$=x(u,q,H,W),$&&I(u,q,H,W),W!==null&&n.update(W,e.ELEMENT_ARRAY_BUFFER),($||d)&&(d=!1,_(u,P,H,q),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(W).buffer))}function v(){return e.createVertexArray()}function E(u){return e.bindVertexArray(u)}function b(u){return e.deleteVertexArray(u)}function S(u,P,H){const q=H.wireframe===!0;let W=i[u.id];W===void 0&&(W={},i[u.id]=W);let $=W[P.id];$===void 0&&($={},W[P.id]=$);let X=$[q];return X===void 0&&(X=T(v()),$[q]=X),X}function T(u){const P=[],H=[],q=[];for(let W=0;W<t;W++)P[W]=0,H[W]=0,q[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:q,object:u,attributes:{},index:null}}function x(u,P,H,q){const W=r.attributes,$=P.attributes;let X=0;const ie=H.getAttributes();for(const V in ie)if(ie[V].location>=0){const Me=W[V];let Le=$[V];if(Le===void 0&&(V==="instanceMatrix"&&u.instanceMatrix&&(Le=u.instanceMatrix),V==="instanceColor"&&u.instanceColor&&(Le=u.instanceColor)),Me===void 0||Me.attribute!==Le||Le&&Me.data!==Le.data)return!0;X++}return r.attributesNum!==X||r.index!==q}function I(u,P,H,q){const W={},$=P.attributes;let X=0;const ie=H.getAttributes();for(const V in ie)if(ie[V].location>=0){let Me=$[V];Me===void 0&&(V==="instanceMatrix"&&u.instanceMatrix&&(Me=u.instanceMatrix),V==="instanceColor"&&u.instanceColor&&(Me=u.instanceColor));const Le={};Le.attribute=Me,Me&&Me.data&&(Le.data=Me.data),W[V]=Le,X++}r.attributes=W,r.attributesNum=X,r.index=q}function y(){const u=r.newAttributes;for(let P=0,H=u.length;P<H;P++)u[P]=0}function f(u){o(u,0)}function o(u,P){const H=r.newAttributes,q=r.enabledAttributes,W=r.attributeDivisors;H[u]=1,q[u]===0&&(e.enableVertexAttribArray(u),q[u]=1),W[u]!==P&&(e.vertexAttribDivisor(u,P),W[u]=P)}function M(){const u=r.newAttributes,P=r.enabledAttributes;for(let H=0,q=P.length;H<q;H++)P[H]!==u[H]&&(e.disableVertexAttribArray(H),P[H]=0)}function m(u,P,H,q,W,$,X){X===!0?e.vertexAttribIPointer(u,P,H,W,$):e.vertexAttribPointer(u,P,H,q,W,$)}function _(u,P,H,q){y();const W=q.attributes,$=H.getAttributes(),X=P.defaultAttributeValues;for(const ie in $){const V=$[ie];if(V.location>=0){let me=W[ie];if(me===void 0&&(ie==="instanceMatrix"&&u.instanceMatrix&&(me=u.instanceMatrix),ie==="instanceColor"&&u.instanceColor&&(me=u.instanceColor)),me!==void 0){const Me=me.normalized,Le=me.itemSize,Oe=n.get(me);if(Oe===void 0)continue;const Ze=Oe.buffer,je=Oe.type,ke=Oe.bytesPerElement,z=je===e.INT||je===e.UNSIGNED_INT||me.gpuType===Aa;if(me.isInterleavedBufferAttribute){const Z=me.data,fe=Z.stride,we=me.offset;if(Z.isInstancedInterleavedBuffer){for(let ve=0;ve<V.locationSize;ve++)o(V.location+ve,Z.meshPerAttribute);u.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ve=0;ve<V.locationSize;ve++)f(V.location+ve);e.bindBuffer(e.ARRAY_BUFFER,Ze);for(let ve=0;ve<V.locationSize;ve++)m(V.location+ve,Le/V.locationSize,je,Me,fe*ke,(we+Le/V.locationSize*ve)*ke,z)}else{if(me.isInstancedBufferAttribute){for(let Z=0;Z<V.locationSize;Z++)o(V.location+Z,me.meshPerAttribute);u.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Z=0;Z<V.locationSize;Z++)f(V.location+Z);e.bindBuffer(e.ARRAY_BUFFER,Ze);for(let Z=0;Z<V.locationSize;Z++)m(V.location+Z,Le/V.locationSize,je,Me,Le*ke,Le/V.locationSize*Z*ke,z)}}else if(X!==void 0){const Me=X[ie];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(V.location,Me);break;case 3:e.vertexAttrib3fv(V.location,Me);break;case 4:e.vertexAttrib4fv(V.location,Me);break;default:e.vertexAttrib1fv(V.location,Me)}}}}M()}function D(){F();for(const u in i){const P=i[u];for(const H in P){const q=P[H];for(const W in q)b(q[W].object),delete q[W];delete P[H]}delete i[u]}}function A(u){if(i[u.id]===void 0)return;const P=i[u.id];for(const H in P){const q=P[H];for(const W in q)b(q[W].object),delete q[W];delete P[H]}delete i[u.id]}function L(u){for(const P in i){const H=i[P];if(H[u.id]===void 0)continue;const q=H[u.id];for(const W in q)b(q[W].object),delete q[W];delete H[u.id]}}function F(){h(),d=!0,r!==a&&(r=a,E(r.object))}function h(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:l,reset:F,resetDefaultState:h,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:f,disableUnusedAttributes:M}}function _d(e,n,t){let i;function a(E){i=E}function r(E,b){e.drawArrays(i,E,b),t.update(b,i,1)}function d(E,b,S){S!==0&&(e.drawArraysInstanced(i,E,b,S),t.update(b,i,S))}function l(E,b,S){if(S===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,E,0,b,0,S);let x=0;for(let I=0;I<S;I++)x+=b[I];t.update(x,i,1)}function v(E,b,S,T){if(S===0)return;const x=n.get("WEBGL_multi_draw");if(x===null)for(let I=0;I<E.length;I++)d(E[I],b[I],T[I]);else{x.multiDrawArraysInstancedWEBGL(i,E,0,b,0,T,0,S);let I=0;for(let y=0;y<S;y++)I+=b[y]*T[y];t.update(I,i,1)}}this.setMode=a,this.render=r,this.renderInstances=d,this.renderMultiDraw=l,this.renderMultiDrawInstances=v}function gd(e,n,t,i){let a;function r(){if(a!==void 0)return a;if(n.has("EXT_texture_filter_anisotropic")===!0){const L=n.get("EXT_texture_filter_anisotropic");a=e.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function d(L){return!(L!==Ct&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(L){const F=L===On&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(L!==Vt&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Bt&&!F)}function v(L){if(L==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let E=t.precision!==void 0?t.precision:"highp";const b=v(E);b!==E&&(console.warn("THREE.WebGLRenderer:",E,"not supported, using",b,"instead."),E=b);const S=t.logarithmicDepthBuffer===!0,T=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),x=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),I=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),o=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),m=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),D=I>0,A=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:v,textureFormatReadable:d,textureTypeReadable:l,precision:E,logarithmicDepthBuffer:S,reversedDepthBuffer:T,maxTextures:x,maxVertexTextures:I,maxTextureSize:y,maxCubemapSize:f,maxAttributes:o,maxVertexUniforms:M,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:D,maxSamples:A}}function vd(e){const n=this;let t=null,i=0,a=!1,r=!1;const d=new bi,l=new He,v={value:null,needsUpdate:!1};this.uniform=v,this.numPlanes=0,this.numIntersection=0,this.init=function(S,T){const x=S.length!==0||T||i!==0||a;return a=T,i=S.length,x},this.beginShadows=function(){r=!0,b(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(S,T){t=b(S,T,0)},this.setState=function(S,T,x){const I=S.clippingPlanes,y=S.clipIntersection,f=S.clipShadows,o=e.get(S);if(!a||I===null||I.length===0||r&&!f)r?b(null):E();else{const M=r?0:i,m=M*4;let _=o.clippingState||null;v.value=_,_=b(I,T,m,x);for(let D=0;D!==m;++D)_[D]=t[D];o.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function E(){v.value!==t&&(v.value=t,v.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function b(S,T,x,I){const y=S!==null?S.length:0;let f=null;if(y!==0){if(f=v.value,I!==!0||f===null){const o=x+y*4,M=T.matrixWorldInverse;l.getNormalMatrix(M),(f===null||f.length<o)&&(f=new Float32Array(o));for(let m=0,_=x;m!==y;++m,_+=4)d.copy(S[m]).applyMatrix4(M,l),d.normal.toArray(f,_),f[_+3]=d.constant}v.value=f,v.needsUpdate=!0}return n.numPlanes=y,n.numIntersection=0,f}}function Ed(e){let n=new WeakMap;function t(d,l){return l===Ei?d.mapping=un:l===Si&&(d.mapping=Qt),d}function i(d){if(d&&d.isTexture){const l=d.mapping;if(l===Ei||l===Si)if(n.has(d)){const v=n.get(d).texture;return t(v,d.mapping)}else{const v=d.image;if(v&&v.height>0){const E=new Zo(v.height);return E.fromEquirectangularTexture(e,d),n.set(d,E),d.addEventListener("dispose",a),t(E.texture,d.mapping)}else return null}}return d}function a(d){const l=d.target;l.removeEventListener("dispose",a);const v=n.get(l);v!==void 0&&(n.delete(l),v.dispose())}function r(){n=new WeakMap}return{get:i,dispose:r}}const qt=4,wr=[.125,.215,.35,.446,.526,.582],Ft=20,Zn=new La,Cr=new We;let jn=null,Qn=0,Jn=0,ei=!1;const Ot=(1+Math.sqrt(5))/2,zt=1/Ot,Pr=[new de(-Ot,zt,0),new de(Ot,zt,0),new de(-zt,0,Ot),new de(zt,0,Ot),new de(0,Ot,-zt),new de(0,Ot,zt),new de(-1,1,-1),new de(1,1,-1),new de(-1,1,1),new de(1,1,1)],Sd=new de;class Dr{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,a=100,r={}){const{size:d=256,position:l=Sd}=r;jn=this._renderer.getRenderTarget(),Qn=this._renderer.getActiveCubeFace(),Jn=this._renderer.getActiveMipmapLevel(),ei=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const v=this._allocateTargets();return v.depthBuffer=!0,this._sceneToCubeUV(n,i,a,v,l),t>0&&this._blur(v,0,0,t),this._applyPMREM(v),this._cleanup(v),v}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ur(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(jn,Qn,Jn),this._renderer.xr.enabled=ei,n.scissorTest=!1,En(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===un||n.mapping===Qt?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),jn=this._renderer.getRenderTarget(),Qn=this._renderer.getActiveCubeFace(),Jn=this._renderer.getActiveMipmapLevel(),ei=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:On,format:Ct,colorSpace:Fn,depthBuffer:!1},a=Lr(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lr(n,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Md(r)),this._blurMaterial=Td(r,n,t)}return a}_compileMaterial(n){const t=new ut(this._lodPlanes[0],n);this._renderer.compile(t,Zn)}_sceneToCubeUV(n,t,i,a,r){const v=new $t(90,1,t,i),E=[1,-1,1,1,1,1],b=[1,1,1,-1,-1,-1],S=this._renderer,T=S.autoClear,x=S.toneMapping;S.getClearColor(Cr),S.toneMapping=Pt,S.autoClear=!1,S.state.buffers.depth.getReversed()&&(S.setRenderTarget(a),S.clearDepth(),S.setRenderTarget(null));const y=new Pi({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),f=new ut(new Ci,y);let o=!1;const M=n.background;M?M.isColor&&(y.color.copy(M),n.background=null,o=!0):(y.color.copy(Cr),o=!0);for(let m=0;m<6;m++){const _=m%3;_===0?(v.up.set(0,E[m],0),v.position.set(r.x,r.y,r.z),v.lookAt(r.x+b[m],r.y,r.z)):_===1?(v.up.set(0,0,E[m]),v.position.set(r.x,r.y,r.z),v.lookAt(r.x,r.y+b[m],r.z)):(v.up.set(0,E[m],0),v.position.set(r.x,r.y,r.z),v.lookAt(r.x,r.y,r.z+b[m]));const D=this._cubeSize;En(a,_*D,m>2?D:0,D,D),S.setRenderTarget(a),o&&S.render(f,v),S.render(n,v)}f.geometry.dispose(),f.material.dispose(),S.toneMapping=x,S.autoClear=T,n.background=M}_textureToCubeUV(n,t){const i=this._renderer,a=n.mapping===un||n.mapping===Qt;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ur()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yr());const r=a?this._cubemapMaterial:this._equirectMaterial,d=new ut(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=n;const v=this._cubeSize;En(t,0,0,3*v,2*v),i.setRenderTarget(t),i.render(d,Zn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let r=1;r<a;r++){const d=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=Pr[(a-r-1)%Pr.length];this._blur(n,r-1,r,d,l)}t.autoClear=i}_blur(n,t,i,a,r){const d=this._pingPongRenderTarget;this._halfBlur(n,d,t,i,a,"latitudinal",r),this._halfBlur(d,n,i,i,a,"longitudinal",r)}_halfBlur(n,t,i,a,r,d,l){const v=this._renderer,E=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const b=3,S=new ut(this._lodPlanes[a],E),T=E.uniforms,x=this._sizeLods[i]-1,I=isFinite(r)?Math.PI/(2*x):2*Math.PI/(2*Ft-1),y=r/I,f=isFinite(r)?1+Math.floor(b*y):Ft;f>Ft&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ft}`);const o=[];let M=0;for(let L=0;L<Ft;++L){const F=L/y,h=Math.exp(-F*F/2);o.push(h),L===0?M+=h:L<f&&(M+=2*h)}for(let L=0;L<o.length;L++)o[L]=o[L]/M;T.envMap.value=n.texture,T.samples.value=f,T.weights.value=o,T.latitudinal.value=d==="latitudinal",l&&(T.poleAxis.value=l);const{_lodMax:m}=this;T.dTheta.value=I,T.mipInt.value=m-i;const _=this._sizeLods[a],D=3*_*(a>m-qt?a-m+qt:0),A=4*(this._cubeSize-_);En(t,D,A,3*_,2*_),v.setRenderTarget(t),v.render(S,Zn)}}function Md(e){const n=[],t=[],i=[];let a=e;const r=e-qt+1+wr.length;for(let d=0;d<r;d++){const l=Math.pow(2,a);t.push(l);let v=1/l;d>e-qt?v=wr[d-e+qt-1]:d===0&&(v=0),i.push(v);const E=1/(l-2),b=-E,S=1+E,T=[b,b,S,b,S,S,b,b,S,S,b,S],x=6,I=6,y=3,f=2,o=1,M=new Float32Array(y*I*x),m=new Float32Array(f*I*x),_=new Float32Array(o*I*x);for(let A=0;A<x;A++){const L=A%3*2/3-1,F=A>2?0:-1,h=[L,F,0,L+2/3,F,0,L+2/3,F+1,0,L,F,0,L+2/3,F+1,0,L,F+1,0];M.set(h,y*I*A),m.set(T,f*I*A);const u=[A,A,A,A,A,A];_.set(u,o*I*A)}const D=new wi;D.setAttribute("position",new ln(M,y)),D.setAttribute("uv",new ln(m,f)),D.setAttribute("faceIndex",new ln(_,o)),n.push(D),a>qt&&a--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function Lr(e,n,t){const i=new jt(e,n,t);return i.texture.mapping=Bn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function En(e,n,t,i,a){e.viewport.set(n,t,i,a),e.scissor.set(n,t,i,a)}function Td(e,n,t){const i=new Float32Array(Ft),a=new de(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:Ft,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Di(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ht,depthTest:!1,depthWrite:!1})}function yr(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Di(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ht,depthTest:!1,depthWrite:!1})}function Ur(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Di(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ht,depthTest:!1,depthWrite:!1})}function Di(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xd(e){let n=new WeakMap,t=null;function i(l){if(l&&l.isTexture){const v=l.mapping,E=v===Ei||v===Si,b=v===un||v===Qt;if(E||b){let S=n.get(l);const T=S!==void 0?S.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==T)return t===null&&(t=new Dr(e)),S=E?t.fromEquirectangular(l,S):t.fromCubemap(l,S),S.texture.pmremVersion=l.pmremVersion,n.set(l,S),S.texture;if(S!==void 0)return S.texture;{const x=l.image;return E&&x&&x.height>0||b&&x&&a(x)?(t===null&&(t=new Dr(e)),S=E?t.fromEquirectangular(l):t.fromCubemap(l),S.texture.pmremVersion=l.pmremVersion,n.set(l,S),l.addEventListener("dispose",r),S.texture):null}}}return l}function a(l){let v=0;const E=6;for(let b=0;b<E;b++)l[b]!==void 0&&v++;return v===E}function r(l){const v=l.target;v.removeEventListener("dispose",r);const E=n.get(v);E!==void 0&&(n.delete(v),E.dispose())}function d(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:d}}function Ad(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let a;switch(i){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(i)}return n[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&fi("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Rd(e,n,t,i){const a={},r=new WeakMap;function d(S){const T=S.target;T.index!==null&&n.remove(T.index);for(const I in T.attributes)n.remove(T.attributes[I]);T.removeEventListener("dispose",d),delete a[T.id];const x=r.get(T);x&&(n.remove(x),r.delete(T)),i.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,t.memory.geometries--}function l(S,T){return a[T.id]===!0||(T.addEventListener("dispose",d),a[T.id]=!0,t.memory.geometries++),T}function v(S){const T=S.attributes;for(const x in T)n.update(T[x],e.ARRAY_BUFFER)}function E(S){const T=[],x=S.index,I=S.attributes.position;let y=0;if(x!==null){const M=x.array;y=x.version;for(let m=0,_=M.length;m<_;m+=3){const D=M[m+0],A=M[m+1],L=M[m+2];T.push(D,A,A,L,L,D)}}else if(I!==void 0){const M=I.array;y=I.version;for(let m=0,_=M.length/3-1;m<_;m+=3){const D=m+0,A=m+1,L=m+2;T.push(D,A,A,L,L,D)}}else return;const f=new(ns(T)?es:ts)(T,1);f.version=y;const o=r.get(S);o&&n.remove(o),r.set(S,f)}function b(S){const T=r.get(S);if(T){const x=S.index;x!==null&&T.version<x.version&&E(S)}else E(S);return r.get(S)}return{get:l,update:v,getWireframeAttribute:b}}function bd(e,n,t){let i;function a(T){i=T}let r,d;function l(T){r=T.type,d=T.bytesPerElement}function v(T,x){e.drawElements(i,x,r,T*d),t.update(x,i,1)}function E(T,x,I){I!==0&&(e.drawElementsInstanced(i,x,r,T*d,I),t.update(x,i,I))}function b(T,x,I){if(I===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,r,T,0,I);let f=0;for(let o=0;o<I;o++)f+=x[o];t.update(f,i,1)}function S(T,x,I,y){if(I===0)return;const f=n.get("WEBGL_multi_draw");if(f===null)for(let o=0;o<T.length;o++)E(T[o]/d,x[o],y[o]);else{f.multiDrawElementsInstancedWEBGL(i,x,0,r,T,0,y,0,I);let o=0;for(let M=0;M<I;M++)o+=x[M]*y[M];t.update(o,i,1)}}this.setMode=a,this.setIndex=l,this.render=v,this.renderInstances=E,this.renderMultiDraw=b,this.renderMultiDrawInstances=S}function wd(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,d,l){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=l*(r/3);break;case e.LINES:t.lines+=l*(r/2);break;case e.LINE_STRIP:t.lines+=l*(r-1);break;case e.LINE_LOOP:t.lines+=l*r;break;case e.POINTS:t.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:a,update:i}}function Cd(e,n,t){const i=new WeakMap,a=new dt;function r(d,l,v){const E=d.morphTargetInfluences,b=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,S=b!==void 0?b.length:0;let T=i.get(l);if(T===void 0||T.count!==S){let h=function(){L.dispose(),i.delete(l),l.removeEventListener("dispose",h)};T!==void 0&&T.texture.dispose();const x=l.morphAttributes.position!==void 0,I=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],o=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let m=0;x===!0&&(m=1),I===!0&&(m=2),y===!0&&(m=3);let _=l.attributes.position.count*m,D=1;_>n.maxTextureSize&&(D=Math.ceil(_/n.maxTextureSize),_=n.maxTextureSize);const A=new Float32Array(_*D*4*S),L=new Ca(A,_,D,S);L.type=Bt,L.needsUpdate=!0;const F=m*4;for(let u=0;u<S;u++){const P=f[u],H=o[u],q=M[u],W=_*D*4*u;for(let $=0;$<P.count;$++){const X=$*F;x===!0&&(a.fromBufferAttribute(P,$),A[W+X+0]=a.x,A[W+X+1]=a.y,A[W+X+2]=a.z,A[W+X+3]=0),I===!0&&(a.fromBufferAttribute(H,$),A[W+X+4]=a.x,A[W+X+5]=a.y,A[W+X+6]=a.z,A[W+X+7]=0),y===!0&&(a.fromBufferAttribute(q,$),A[W+X+8]=a.x,A[W+X+9]=a.y,A[W+X+10]=a.z,A[W+X+11]=q.itemSize===4?a.w:1)}}T={count:S,texture:L,size:new Ke(_,D)},i.set(l,T),l.addEventListener("dispose",h)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)v.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let x=0;for(let y=0;y<E.length;y++)x+=E[y];const I=l.morphTargetsRelative?1:1-x;v.getUniforms().setValue(e,"morphTargetBaseInfluence",I),v.getUniforms().setValue(e,"morphTargetInfluences",E)}v.getUniforms().setValue(e,"morphTargetsTexture",T.texture,t),v.getUniforms().setValue(e,"morphTargetsTextureSize",T.size)}return{update:r}}function Pd(e,n,t,i){let a=new WeakMap;function r(v){const E=i.render.frame,b=v.geometry,S=n.get(v,b);if(a.get(S)!==E&&(n.update(S),a.set(S,E)),v.isInstancedMesh&&(v.hasEventListener("dispose",l)===!1&&v.addEventListener("dispose",l),a.get(v)!==E&&(t.update(v.instanceMatrix,e.ARRAY_BUFFER),v.instanceColor!==null&&t.update(v.instanceColor,e.ARRAY_BUFFER),a.set(v,E))),v.isSkinnedMesh){const T=v.skeleton;a.get(T)!==E&&(T.update(),a.set(T,E))}return S}function d(){a=new WeakMap}function l(v){const E=v.target;E.removeEventListener("dispose",l),t.remove(E.instanceMatrix),E.instanceColor!==null&&t.remove(E.instanceColor)}return{update:r,dispose:d}}const Fa=new hs,Ir=new va(1,1),Ba=new Ca,Ha=new ps,Ga=new us,Nr=[],Or=[],Fr=new Float32Array(16),Br=new Float32Array(9),Hr=new Float32Array(4);function en(e,n,t){const i=e[0];if(i<=0||i>0)return e;const a=n*t;let r=Nr[a];if(r===void 0&&(r=new Float32Array(a),Nr[a]=r),n!==0){i.toArray(r,0);for(let d=1,l=0;d!==n;++d)l+=t,e[d].toArray(r,l)}return r}function lt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ct(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Hn(e,n){let t=Or[n];t===void 0&&(t=new Int32Array(n),Or[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Dd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Ld(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2fv(this.addr,n),ct(t,n)}}function yd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(lt(t,n))return;e.uniform3fv(this.addr,n),ct(t,n)}}function Ud(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4fv(this.addr,n),ct(t,n)}}function Id(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ct(t,n)}else{if(lt(t,i))return;Hr.set(i),e.uniformMatrix2fv(this.addr,!1,Hr),ct(t,i)}}function Nd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ct(t,n)}else{if(lt(t,i))return;Br.set(i),e.uniformMatrix3fv(this.addr,!1,Br),ct(t,i)}}function Od(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(lt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ct(t,n)}else{if(lt(t,i))return;Fr.set(i),e.uniformMatrix4fv(this.addr,!1,Fr),ct(t,i)}}function Fd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Bd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2iv(this.addr,n),ct(t,n)}}function Hd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(lt(t,n))return;e.uniform3iv(this.addr,n),ct(t,n)}}function Gd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4iv(this.addr,n),ct(t,n)}}function Vd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function kd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(lt(t,n))return;e.uniform2uiv(this.addr,n),ct(t,n)}}function zd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(lt(t,n))return;e.uniform3uiv(this.addr,n),ct(t,n)}}function Wd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(lt(t,n))return;e.uniform4uiv(this.addr,n),ct(t,n)}}function Xd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let r;this.type===e.SAMPLER_2D_SHADOW?(Ir.compareFunction=Ea,r=Ir):r=Fa,t.setTexture2D(n||r,a)}function Yd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(n||Ha,a)}function Kd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(n||Ga,a)}function qd(e,n,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(n||Ba,a)}function $d(e){switch(e){case 5126:return Dd;case 35664:return Ld;case 35665:return yd;case 35666:return Ud;case 35674:return Id;case 35675:return Nd;case 35676:return Od;case 5124:case 35670:return Fd;case 35667:case 35671:return Bd;case 35668:case 35672:return Hd;case 35669:case 35673:return Gd;case 5125:return Vd;case 36294:return kd;case 36295:return zd;case 36296:return Wd;case 35678:case 36198:case 36298:case 36306:case 35682:return Xd;case 35679:case 36299:case 36307:return Yd;case 35680:case 36300:case 36308:case 36293:return Kd;case 36289:case 36303:case 36311:case 36292:return qd}}function Zd(e,n){e.uniform1fv(this.addr,n)}function jd(e,n){const t=en(n,this.size,2);e.uniform2fv(this.addr,t)}function Qd(e,n){const t=en(n,this.size,3);e.uniform3fv(this.addr,t)}function Jd(e,n){const t=en(n,this.size,4);e.uniform4fv(this.addr,t)}function ef(e,n){const t=en(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function tf(e,n){const t=en(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function nf(e,n){const t=en(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function rf(e,n){e.uniform1iv(this.addr,n)}function af(e,n){e.uniform2iv(this.addr,n)}function of(e,n){e.uniform3iv(this.addr,n)}function sf(e,n){e.uniform4iv(this.addr,n)}function lf(e,n){e.uniform1uiv(this.addr,n)}function cf(e,n){e.uniform2uiv(this.addr,n)}function df(e,n){e.uniform3uiv(this.addr,n)}function ff(e,n){e.uniform4uiv(this.addr,n)}function uf(e,n,t){const i=this.cache,a=n.length,r=Hn(t,a);lt(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));for(let d=0;d!==a;++d)t.setTexture2D(n[d]||Fa,r[d])}function pf(e,n,t){const i=this.cache,a=n.length,r=Hn(t,a);lt(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));for(let d=0;d!==a;++d)t.setTexture3D(n[d]||Ha,r[d])}function hf(e,n,t){const i=this.cache,a=n.length,r=Hn(t,a);lt(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));for(let d=0;d!==a;++d)t.setTextureCube(n[d]||Ga,r[d])}function mf(e,n,t){const i=this.cache,a=n.length,r=Hn(t,a);lt(i,r)||(e.uniform1iv(this.addr,r),ct(i,r));for(let d=0;d!==a;++d)t.setTexture2DArray(n[d]||Ba,r[d])}function _f(e){switch(e){case 5126:return Zd;case 35664:return jd;case 35665:return Qd;case 35666:return Jd;case 35674:return ef;case 35675:return tf;case 35676:return nf;case 5124:case 35670:return rf;case 35667:case 35671:return af;case 35668:case 35672:return of;case 35669:case 35673:return sf;case 5125:return lf;case 36294:return cf;case 36295:return df;case 36296:return ff;case 35678:case 36198:case 36298:case 36306:case 35682:return uf;case 35679:case 36299:case 36307:return pf;case 35680:case 36300:case 36308:case 36293:return hf;case 36289:case 36303:case 36311:case 36292:return mf}}class gf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$d(t.type)}}class vf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_f(t.type)}}class Ef{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const a=this.seq;for(let r=0,d=a.length;r!==d;++r){const l=a[r];l.setValue(n,t[l.id],i)}}}const ti=/(\w+)(\])?(\[|\.)?/g;function Gr(e,n){e.seq.push(n),e.map[n.id]=n}function Sf(e,n,t){const i=e.name,a=i.length;for(ti.lastIndex=0;;){const r=ti.exec(i),d=ti.lastIndex;let l=r[1];const v=r[2]==="]",E=r[3];if(v&&(l=l|0),E===void 0||E==="["&&d+2===a){Gr(t,E===void 0?new gf(l,e,n):new vf(l,e,n));break}else{let S=t.map[l];S===void 0&&(S=new Ef(l),Gr(t,S)),t=S}}}class Cn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const r=n.getActiveUniform(t,a),d=n.getUniformLocation(t,r.name);Sf(r,d,this)}}setValue(n,t,i,a){const r=this.map[t];r!==void 0&&r.setValue(n,i,a)}setOptional(n,t,i){const a=t[i];a!==void 0&&this.setValue(n,i,a)}static upload(n,t,i,a){for(let r=0,d=t.length;r!==d;++r){const l=t[r],v=i[l.id];v.needsUpdate!==!1&&l.setValue(n,v.value,a)}}static seqWithValue(n,t){const i=[];for(let a=0,r=n.length;a!==r;++a){const d=n[a];d.id in t&&i.push(d)}return i}}function Vr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Mf=37297;let Tf=0;function xf(e,n){const t=e.split(`
`),i=[],a=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let d=a;d<r;d++){const l=d+1;i.push(`${l===n?">":" "} ${l}: ${t[d]}`)}return i.join(`
`)}const kr=new He;function Af(e){at._getMatrix(kr,at.workingColorSpace,e);const n=`mat3( ${kr.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(e)){case Da:return[n,"LinearTransferOETF"];case tt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function zr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const d=/ERROR: 0:(\d+)/.exec(r);if(d){const l=parseInt(d[1]);return t.toUpperCase()+`

`+r+`

`+xf(e.getShaderSource(n),l)}else return r}function Rf(e,n){const t=Af(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bf(e,n){let t;switch(n){case fs:t="Linear";break;case ds:t="Reinhard";break;case cs:t="Cineon";break;case ls:t="ACESFilmic";break;case ss:t="AgX";break;case os:t="Neutral";break;case as:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Sn=new de;function wf(){at.getLuminanceCoefficients(Sn);const e=Sn.x.toFixed(4),n=Sn.y.toFixed(4),t=Sn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cf(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(an).join(`
`)}function Pf(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Df(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=e.getActiveAttrib(n,a),d=r.name;let l=1;r.type===e.FLOAT_MAT2&&(l=2),r.type===e.FLOAT_MAT3&&(l=3),r.type===e.FLOAT_MAT4&&(l=4),t[d]={type:r.type,location:e.getAttribLocation(n,d),locationSize:l}}return t}function an(e){return e!==""}function Wr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Xr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Lf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mi(e){return e.replace(Lf,Uf)}const yf=new Map;function Uf(e,n){let t=Ne[n];if(t===void 0){const i=yf.get(n);if(i!==void 0)t=Ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Mi(t)}const If=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yr(e){return e.replace(If,Nf)}function Nf(e,n,t,i){let a="";for(let r=parseInt(n);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Kr(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function Of(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Sa?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===rs?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===wt&&(n="SHADOWMAP_TYPE_VSM"),n}function Ff(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case un:case Qt:n="ENVMAP_TYPE_CUBE";break;case Bn:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Bf(e){let n="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Qt&&(n="ENVMAP_MODE_REFRACTION"),n}function Hf(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case vs:n="ENVMAP_BLENDING_MULTIPLY";break;case gs:n="ENVMAP_BLENDING_MIX";break;case _s:n="ENVMAP_BLENDING_ADD";break}return n}function Gf(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Vf(e,n,t,i){const a=e.getContext(),r=t.defines;let d=t.vertexShader,l=t.fragmentShader;const v=Of(t),E=Ff(t),b=Bf(t),S=Hf(t),T=Gf(t),x=Cf(t),I=Pf(r),y=a.createProgram();let f,o,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,I].filter(an).join(`
`),f.length>0&&(f+=`
`),o=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,I].filter(an).join(`
`),o.length>0&&(o+=`
`)):(f=[Kr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,I,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+b:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+v:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(an).join(`
`),o=[Kr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,I,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+E:"",t.envMap?"#define "+b:"",t.envMap?"#define "+S:"",T?"#define CUBEUV_TEXEL_WIDTH "+T.texelWidth:"",T?"#define CUBEUV_TEXEL_HEIGHT "+T.texelHeight:"",T?"#define CUBEUV_MAX_MIP "+T.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+v:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pt?"#define TONE_MAPPING":"",t.toneMapping!==Pt?Ne.tonemapping_pars_fragment:"",t.toneMapping!==Pt?bf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,Rf("linearToOutputTexel",t.outputColorSpace),wf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(an).join(`
`)),d=Mi(d),d=Wr(d,t),d=Xr(d,t),l=Mi(l),l=Wr(l,t),l=Xr(l,t),d=Yr(d),l=Yr(l),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,o=["#define varying in",t.glslVersion===Sr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+o);const m=M+f+d,_=M+o+l,D=Vr(a,a.VERTEX_SHADER,m),A=Vr(a,a.FRAGMENT_SHADER,_);a.attachShader(y,D),a.attachShader(y,A),t.index0AttributeName!==void 0?a.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(y,0,"position"),a.linkProgram(y);function L(P){if(e.debug.checkShaderErrors){const H=a.getProgramInfoLog(y)||"",q=a.getShaderInfoLog(D)||"",W=a.getShaderInfoLog(A)||"",$=H.trim(),X=q.trim(),ie=W.trim();let V=!0,me=!0;if(a.getProgramParameter(y,a.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,y,D,A);else{const Me=zr(a,D,"vertex"),Le=zr(a,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(y,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+$+`
`+Me+`
`+Le)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(X===""||ie==="")&&(me=!1);me&&(P.diagnostics={runnable:V,programLog:$,vertexShader:{log:X,prefix:f},fragmentShader:{log:ie,prefix:o}})}a.deleteShader(D),a.deleteShader(A),F=new Cn(a,y),h=Df(a,y)}let F;this.getUniforms=function(){return F===void 0&&L(this),F};let h;this.getAttributes=function(){return h===void 0&&L(this),h};let u=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return u===!1&&(u=a.getProgramParameter(y,Mf)),u},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tf++,this.cacheKey=n,this.usedTimes=1,this.program=y,this.vertexShader=D,this.fragmentShader=A,this}let kf=0;class zf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),d=this._getShaderCacheForMaterial(n);return d.has(a)===!1&&(d.add(a),a.usedTimes++),d.has(r)===!1&&(d.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Wf(n),t.set(n,i)),i}}class Wf{constructor(n){this.id=kf++,this.code=n,this.usedTimes=0}}function Xf(e,n,t,i,a,r,d){const l=new is,v=new zf,E=new Set,b=[],S=a.logarithmicDepthBuffer,T=a.vertexTextures;let x=a.precision;const I={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(h){return E.add(h),h===0?"uv":`uv${h}`}function f(h,u,P,H,q){const W=H.fog,$=q.geometry,X=h.isMeshStandardMaterial?H.environment:null,ie=(h.isMeshStandardMaterial?t:n).get(h.envMap||X),V=ie&&ie.mapping===Bn?ie.image.height:null,me=I[h.type];h.precision!==null&&(x=a.getMaxPrecision(h.precision),x!==h.precision&&console.warn("THREE.WebGLProgram.getParameters:",h.precision,"not supported, using",x,"instead."));const Me=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Le=Me!==void 0?Me.length:0;let Oe=0;$.morphAttributes.position!==void 0&&(Oe=1),$.morphAttributes.normal!==void 0&&(Oe=2),$.morphAttributes.color!==void 0&&(Oe=3);let Ze,je,ke,z;if(me){const ze=Rt[me];Ze=ze.vertexShader,je=ze.fragmentShader}else Ze=h.vertexShader,je=h.fragmentShader,v.update(h),ke=v.getVertexShaderID(h),z=v.getFragmentShaderID(h);const Z=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),we=q.isInstancedMesh===!0,ve=q.isBatchedMesh===!0,Fe=!!h.map,ot=!!h.matcap,g=!!ie,Xe=!!h.aoMap,ye=!!h.lightMap,B=!!h.bumpMap,K=!!h.normalMap,be=!!h.displacementMap,ee=!!h.emissiveMap,Ae=!!h.metalnessMap,Ge=!!h.roughnessMap,Qe=h.anisotropy>0,p=h.clearcoat>0,s=h.dispersion>0,U=h.iridescence>0,k=h.sheen>0,j=h.transmission>0,G=Qe&&!!h.anisotropyMap,Te=p&&!!h.clearcoatMap,re=p&&!!h.clearcoatNormalMap,ge=p&&!!h.clearcoatRoughnessMap,Ee=U&&!!h.iridescenceMap,te=U&&!!h.iridescenceThicknessMap,ce=k&&!!h.sheenColorMap,Pe=k&&!!h.sheenRoughnessMap,Se=!!h.specularMap,se=!!h.specularColorMap,Ie=!!h.specularIntensityMap,R=j&&!!h.transmissionMap,ne=j&&!!h.thicknessMap,ae=!!h.gradientMap,pe=!!h.alphaMap,Q=h.alphaTest>0,Y=!!h.alphaHash,_e=!!h.extensions;let Ue=Pt;h.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ue=e.toneMapping);const Je={shaderID:me,shaderType:h.type,shaderName:h.name,vertexShader:Ze,fragmentShader:je,defines:h.defines,customVertexShaderID:ke,customFragmentShaderID:z,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:x,batching:ve,batchingColor:ve&&q._colorsTexture!==null,instancing:we,instancingColor:we&&q.instanceColor!==null,instancingMorph:we&&q.morphTexture!==null,supportsVertexTextures:T,outputColorSpace:Z===null?e.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Fn,alphaToCoverage:!!h.alphaToCoverage,map:Fe,matcap:ot,envMap:g,envMapMode:g&&ie.mapping,envMapCubeUVHeight:V,aoMap:Xe,lightMap:ye,bumpMap:B,normalMap:K,displacementMap:T&&be,emissiveMap:ee,normalMapObjectSpace:K&&h.normalMapType===Jo,normalMapTangentSpace:K&&h.normalMapType===Qo,metalnessMap:Ae,roughnessMap:Ge,anisotropy:Qe,anisotropyMap:G,clearcoat:p,clearcoatMap:Te,clearcoatNormalMap:re,clearcoatRoughnessMap:ge,dispersion:s,iridescence:U,iridescenceMap:Ee,iridescenceThicknessMap:te,sheen:k,sheenColorMap:ce,sheenRoughnessMap:Pe,specularMap:Se,specularColorMap:se,specularIntensityMap:Ie,transmission:j,transmissionMap:R,thicknessMap:ne,gradientMap:ae,opaque:h.transparent===!1&&h.blending===wn&&h.alphaToCoverage===!1,alphaMap:pe,alphaTest:Q,alphaHash:Y,combine:h.combine,mapUv:Fe&&y(h.map.channel),aoMapUv:Xe&&y(h.aoMap.channel),lightMapUv:ye&&y(h.lightMap.channel),bumpMapUv:B&&y(h.bumpMap.channel),normalMapUv:K&&y(h.normalMap.channel),displacementMapUv:be&&y(h.displacementMap.channel),emissiveMapUv:ee&&y(h.emissiveMap.channel),metalnessMapUv:Ae&&y(h.metalnessMap.channel),roughnessMapUv:Ge&&y(h.roughnessMap.channel),anisotropyMapUv:G&&y(h.anisotropyMap.channel),clearcoatMapUv:Te&&y(h.clearcoatMap.channel),clearcoatNormalMapUv:re&&y(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&y(h.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&y(h.iridescenceMap.channel),iridescenceThicknessMapUv:te&&y(h.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&y(h.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&y(h.sheenRoughnessMap.channel),specularMapUv:Se&&y(h.specularMap.channel),specularColorMapUv:se&&y(h.specularColorMap.channel),specularIntensityMapUv:Ie&&y(h.specularIntensityMap.channel),transmissionMapUv:R&&y(h.transmissionMap.channel),thicknessMapUv:ne&&y(h.thicknessMap.channel),alphaMapUv:pe&&y(h.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(K||Qe),vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!$.attributes.uv&&(Fe||pe),fog:!!W,useFog:h.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:h.flatShading===!0&&h.wireframe===!1,sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:fe,skinning:q.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:Oe,numDirLights:u.directional.length,numPointLights:u.point.length,numSpotLights:u.spot.length,numSpotLightMaps:u.spotLightMap.length,numRectAreaLights:u.rectArea.length,numHemiLights:u.hemi.length,numDirLightShadows:u.directionalShadowMap.length,numPointLightShadows:u.pointShadowMap.length,numSpotLightShadows:u.spotShadowMap.length,numSpotLightShadowsWithMaps:u.numSpotLightShadowsWithMaps,numLightProbes:u.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:h.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Fe&&h.map.isVideoTexture===!0&&at.getTransfer(h.map.colorSpace)===tt,decodeVideoTextureEmissive:ee&&h.emissiveMap.isVideoTexture===!0&&at.getTransfer(h.emissiveMap.colorSpace)===tt,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===xt,flipSided:h.side===Tt,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:_e&&h.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&h.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Je.vertexUv1s=E.has(1),Je.vertexUv2s=E.has(2),Je.vertexUv3s=E.has(3),E.clear(),Je}function o(h){const u=[];if(h.shaderID?u.push(h.shaderID):(u.push(h.customVertexShaderID),u.push(h.customFragmentShaderID)),h.defines!==void 0)for(const P in h.defines)u.push(P),u.push(h.defines[P]);return h.isRawShaderMaterial===!1&&(M(u,h),m(u,h),u.push(e.outputColorSpace)),u.push(h.customProgramCacheKey),u.join()}function M(h,u){h.push(u.precision),h.push(u.outputColorSpace),h.push(u.envMapMode),h.push(u.envMapCubeUVHeight),h.push(u.mapUv),h.push(u.alphaMapUv),h.push(u.lightMapUv),h.push(u.aoMapUv),h.push(u.bumpMapUv),h.push(u.normalMapUv),h.push(u.displacementMapUv),h.push(u.emissiveMapUv),h.push(u.metalnessMapUv),h.push(u.roughnessMapUv),h.push(u.anisotropyMapUv),h.push(u.clearcoatMapUv),h.push(u.clearcoatNormalMapUv),h.push(u.clearcoatRoughnessMapUv),h.push(u.iridescenceMapUv),h.push(u.iridescenceThicknessMapUv),h.push(u.sheenColorMapUv),h.push(u.sheenRoughnessMapUv),h.push(u.specularMapUv),h.push(u.specularColorMapUv),h.push(u.specularIntensityMapUv),h.push(u.transmissionMapUv),h.push(u.thicknessMapUv),h.push(u.combine),h.push(u.fogExp2),h.push(u.sizeAttenuation),h.push(u.morphTargetsCount),h.push(u.morphAttributeCount),h.push(u.numDirLights),h.push(u.numPointLights),h.push(u.numSpotLights),h.push(u.numSpotLightMaps),h.push(u.numHemiLights),h.push(u.numRectAreaLights),h.push(u.numDirLightShadows),h.push(u.numPointLightShadows),h.push(u.numSpotLightShadows),h.push(u.numSpotLightShadowsWithMaps),h.push(u.numLightProbes),h.push(u.shadowMapType),h.push(u.toneMapping),h.push(u.numClippingPlanes),h.push(u.numClipIntersection),h.push(u.depthPacking)}function m(h,u){l.disableAll(),u.supportsVertexTextures&&l.enable(0),u.instancing&&l.enable(1),u.instancingColor&&l.enable(2),u.instancingMorph&&l.enable(3),u.matcap&&l.enable(4),u.envMap&&l.enable(5),u.normalMapObjectSpace&&l.enable(6),u.normalMapTangentSpace&&l.enable(7),u.clearcoat&&l.enable(8),u.iridescence&&l.enable(9),u.alphaTest&&l.enable(10),u.vertexColors&&l.enable(11),u.vertexAlphas&&l.enable(12),u.vertexUv1s&&l.enable(13),u.vertexUv2s&&l.enable(14),u.vertexUv3s&&l.enable(15),u.vertexTangents&&l.enable(16),u.anisotropy&&l.enable(17),u.alphaHash&&l.enable(18),u.batching&&l.enable(19),u.dispersion&&l.enable(20),u.batchingColor&&l.enable(21),u.gradientMap&&l.enable(22),h.push(l.mask),l.disableAll(),u.fog&&l.enable(0),u.useFog&&l.enable(1),u.flatShading&&l.enable(2),u.logarithmicDepthBuffer&&l.enable(3),u.reversedDepthBuffer&&l.enable(4),u.skinning&&l.enable(5),u.morphTargets&&l.enable(6),u.morphNormals&&l.enable(7),u.morphColors&&l.enable(8),u.premultipliedAlpha&&l.enable(9),u.shadowMapEnabled&&l.enable(10),u.doubleSided&&l.enable(11),u.flipSided&&l.enable(12),u.useDepthPacking&&l.enable(13),u.dithering&&l.enable(14),u.transmission&&l.enable(15),u.sheen&&l.enable(16),u.opaque&&l.enable(17),u.pointsUvs&&l.enable(18),u.decodeVideoTexture&&l.enable(19),u.decodeVideoTextureEmissive&&l.enable(20),u.alphaToCoverage&&l.enable(21),h.push(l.mask)}function _(h){const u=I[h.type];let P;if(u){const H=Rt[u];P=jo.clone(H.uniforms)}else P=h.uniforms;return P}function D(h,u){let P;for(let H=0,q=b.length;H<q;H++){const W=b[H];if(W.cacheKey===u){P=W,++P.usedTimes;break}}return P===void 0&&(P=new Vf(e,u,h,r),b.push(P)),P}function A(h){if(--h.usedTimes===0){const u=b.indexOf(h);b[u]=b[b.length-1],b.pop(),h.destroy()}}function L(h){v.remove(h)}function F(){v.dispose()}return{getParameters:f,getProgramCacheKey:o,getUniforms:_,acquireProgram:D,releaseProgram:A,releaseShaderCache:L,programs:b,dispose:F}}function Yf(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let l=e.get(d);return l===void 0&&(l={},e.set(d,l)),l}function i(d){e.delete(d)}function a(d,l,v){e.get(d)[l]=v}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:a,dispose:r}}function Kf(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function qr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function $r(){const e=[];let n=0;const t=[],i=[],a=[];function r(){n=0,t.length=0,i.length=0,a.length=0}function d(S,T,x,I,y,f){let o=e[n];return o===void 0?(o={id:S.id,object:S,geometry:T,material:x,groupOrder:I,renderOrder:S.renderOrder,z:y,group:f},e[n]=o):(o.id=S.id,o.object=S,o.geometry=T,o.material=x,o.groupOrder=I,o.renderOrder=S.renderOrder,o.z=y,o.group=f),n++,o}function l(S,T,x,I,y,f){const o=d(S,T,x,I,y,f);x.transmission>0?i.push(o):x.transparent===!0?a.push(o):t.push(o)}function v(S,T,x,I,y,f){const o=d(S,T,x,I,y,f);x.transmission>0?i.unshift(o):x.transparent===!0?a.unshift(o):t.unshift(o)}function E(S,T){t.length>1&&t.sort(S||Kf),i.length>1&&i.sort(T||qr),a.length>1&&a.sort(T||qr)}function b(){for(let S=n,T=e.length;S<T;S++){const x=e[S];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:l,unshift:v,finish:b,sort:E}}function qf(){let e=new WeakMap;function n(i,a){const r=e.get(i);let d;return r===void 0?(d=new $r,e.set(i,[d])):a>=r.length?(d=new $r,r.push(d)):d=r[a],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function $f(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new de,color:new We};break;case"SpotLight":t={position:new de,direction:new de,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new de,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new de,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new de,halfWidth:new de,halfHeight:new de};break}return e[n.id]=t,t}}}function Zf(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let jf=0;function Qf(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Jf(e){const n=new $f,t=Zf(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let E=0;E<9;E++)i.probe.push(new de);const a=new de,r=new Mt,d=new Mt;function l(E){let b=0,S=0,T=0;for(let h=0;h<9;h++)i.probe[h].set(0,0,0);let x=0,I=0,y=0,f=0,o=0,M=0,m=0,_=0,D=0,A=0,L=0;E.sort(Qf);for(let h=0,u=E.length;h<u;h++){const P=E[h],H=P.color,q=P.intensity,W=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)b+=H.r*q,S+=H.g*q,T+=H.b*q;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],q);L++}else if(P.isDirectionalLight){const X=n.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ie=P.shadow,V=t.get(P);V.shadowIntensity=ie.intensity,V.shadowBias=ie.bias,V.shadowNormalBias=ie.normalBias,V.shadowRadius=ie.radius,V.shadowMapSize=ie.mapSize,i.directionalShadow[x]=V,i.directionalShadowMap[x]=$,i.directionalShadowMatrix[x]=P.shadow.matrix,M++}i.directional[x]=X,x++}else if(P.isSpotLight){const X=n.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(H).multiplyScalar(q),X.distance=W,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[y]=X;const ie=P.shadow;if(P.map&&(i.spotLightMap[D]=P.map,D++,ie.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[y]=ie.matrix,P.castShadow){const V=t.get(P);V.shadowIntensity=ie.intensity,V.shadowBias=ie.bias,V.shadowNormalBias=ie.normalBias,V.shadowRadius=ie.radius,V.shadowMapSize=ie.mapSize,i.spotShadow[y]=V,i.spotShadowMap[y]=$,_++}y++}else if(P.isRectAreaLight){const X=n.get(P);X.color.copy(H).multiplyScalar(q),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[f]=X,f++}else if(P.isPointLight){const X=n.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const ie=P.shadow,V=t.get(P);V.shadowIntensity=ie.intensity,V.shadowBias=ie.bias,V.shadowNormalBias=ie.normalBias,V.shadowRadius=ie.radius,V.shadowMapSize=ie.mapSize,V.shadowCameraNear=ie.camera.near,V.shadowCameraFar=ie.camera.far,i.pointShadow[I]=V,i.pointShadowMap[I]=$,i.pointShadowMatrix[I]=P.shadow.matrix,m++}i.point[I]=X,I++}else if(P.isHemisphereLight){const X=n.get(P);X.skyColor.copy(P.color).multiplyScalar(q),X.groundColor.copy(P.groundColor).multiplyScalar(q),i.hemi[o]=X,o++}}f>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=b,i.ambient[1]=S,i.ambient[2]=T;const F=i.hash;(F.directionalLength!==x||F.pointLength!==I||F.spotLength!==y||F.rectAreaLength!==f||F.hemiLength!==o||F.numDirectionalShadows!==M||F.numPointShadows!==m||F.numSpotShadows!==_||F.numSpotMaps!==D||F.numLightProbes!==L)&&(i.directional.length=x,i.spot.length=y,i.rectArea.length=f,i.point.length=I,i.hemi.length=o,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=m,i.pointShadowMap.length=m,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=m,i.spotLightMatrix.length=_+D-A,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=L,F.directionalLength=x,F.pointLength=I,F.spotLength=y,F.rectAreaLength=f,F.hemiLength=o,F.numDirectionalShadows=M,F.numPointShadows=m,F.numSpotShadows=_,F.numSpotMaps=D,F.numLightProbes=L,i.version=jf++)}function v(E,b){let S=0,T=0,x=0,I=0,y=0;const f=b.matrixWorldInverse;for(let o=0,M=E.length;o<M;o++){const m=E[o];if(m.isDirectionalLight){const _=i.directional[S];_.direction.setFromMatrixPosition(m.matrixWorld),a.setFromMatrixPosition(m.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(f),S++}else if(m.isSpotLight){const _=i.spot[x];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(m.matrixWorld),a.setFromMatrixPosition(m.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(f),x++}else if(m.isRectAreaLight){const _=i.rectArea[I];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(f),d.identity(),r.copy(m.matrixWorld),r.premultiply(f),d.extractRotation(r),_.halfWidth.set(m.width*.5,0,0),_.halfHeight.set(0,m.height*.5,0),_.halfWidth.applyMatrix4(d),_.halfHeight.applyMatrix4(d),I++}else if(m.isPointLight){const _=i.point[T];_.position.setFromMatrixPosition(m.matrixWorld),_.position.applyMatrix4(f),T++}else if(m.isHemisphereLight){const _=i.hemi[y];_.direction.setFromMatrixPosition(m.matrixWorld),_.direction.transformDirection(f),y++}}}return{setup:l,setupView:v,state:i}}function Zr(e){const n=new Jf(e),t=[],i=[];function a(b){E.camera=b,t.length=0,i.length=0}function r(b){t.push(b)}function d(b){i.push(b)}function l(){n.setup(t)}function v(b){n.setupView(t,b)}const E={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:a,state:E,setupLights:l,setupLightsView:v,pushLight:r,pushShadow:d}}function eu(e){let n=new WeakMap;function t(a,r=0){const d=n.get(a);let l;return d===void 0?(l=new Zr(e),n.set(a,[l])):r>=d.length?(l=new Zr(e),d.push(l)):l=d[r],l}function i(){n=new WeakMap}return{get:t,dispose:i}}const tu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function iu(e,n,t){let i=new ga;const a=new Ke,r=new Ke,d=new dt,l=new Oo({depthPacking:Fo}),v=new Bo,E={},b=t.maxTextureSize,S={[cn]:Tt,[Tt]:cn,[xt]:xt},T=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:tu,fragmentShader:nu}),x=T.clone();x.defines.HORIZONTAL_PASS=1;const I=new wi;I.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ut(I,T),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sa;let o=this.type;this.render=function(A,L,F){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;const h=e.getRenderTarget(),u=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),H=e.state;H.setBlending(Ht),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const q=o!==wt&&this.type===wt,W=o===wt&&this.type!==wt;for(let $=0,X=A.length;$<X;$++){const ie=A[$],V=ie.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const me=V.getFrameExtents();if(a.multiply(me),r.copy(V.mapSize),(a.x>b||a.y>b)&&(a.x>b&&(r.x=Math.floor(b/me.x),a.x=r.x*me.x,V.mapSize.x=r.x),a.y>b&&(r.y=Math.floor(b/me.y),a.y=r.y*me.y,V.mapSize.y=r.y)),V.map===null||q===!0||W===!0){const Le=this.type!==wt?{minFilter:sn,magFilter:sn}:{};V.map!==null&&V.map.dispose(),V.map=new jt(a.x,a.y,Le),V.map.texture.name=ie.name+".shadowMap",V.camera.updateProjectionMatrix()}e.setRenderTarget(V.map),e.clear();const Me=V.getViewportCount();for(let Le=0;Le<Me;Le++){const Oe=V.getViewport(Le);d.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),H.viewport(d),V.updateMatrices(ie,Le),i=V.getFrustum(),_(L,F,V.camera,ie,this.type)}V.isPointLightShadow!==!0&&this.type===wt&&M(V,F),V.needsUpdate=!1}o=this.type,f.needsUpdate=!1,e.setRenderTarget(h,u,P)};function M(A,L){const F=n.update(y);T.defines.VSM_SAMPLES!==A.blurSamples&&(T.defines.VSM_SAMPLES=A.blurSamples,x.defines.VSM_SAMPLES=A.blurSamples,T.needsUpdate=!0,x.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new jt(a.x,a.y)),T.uniforms.shadow_pass.value=A.map.texture,T.uniforms.resolution.value=A.mapSize,T.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(L,null,F,T,y,null),x.uniforms.shadow_pass.value=A.mapPass.texture,x.uniforms.resolution.value=A.mapSize,x.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(L,null,F,x,y,null)}function m(A,L,F,h){let u=null;const P=F.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)u=P;else if(u=F.isPointLight===!0?v:l,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const H=u.uuid,q=L.uuid;let W=E[H];W===void 0&&(W={},E[H]=W);let $=W[q];$===void 0&&($=u.clone(),W[q]=$,L.addEventListener("dispose",D)),u=$}if(u.visible=L.visible,u.wireframe=L.wireframe,h===wt?u.side=L.shadowSide!==null?L.shadowSide:L.side:u.side=L.shadowSide!==null?L.shadowSide:S[L.side],u.alphaMap=L.alphaMap,u.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,u.map=L.map,u.clipShadows=L.clipShadows,u.clippingPlanes=L.clippingPlanes,u.clipIntersection=L.clipIntersection,u.displacementMap=L.displacementMap,u.displacementScale=L.displacementScale,u.displacementBias=L.displacementBias,u.wireframeLinewidth=L.wireframeLinewidth,u.linewidth=L.linewidth,F.isPointLight===!0&&u.isMeshDistanceMaterial===!0){const H=e.properties.get(u);H.light=F}return u}function _(A,L,F,h,u){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&u===wt)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,A.matrixWorld);const q=n.update(A),W=A.material;if(Array.isArray(W)){const $=q.groups;for(let X=0,ie=$.length;X<ie;X++){const V=$[X],me=W[V.materialIndex];if(me&&me.visible){const Me=m(A,me,h,u);A.onBeforeShadow(e,A,L,F,q,Me,V),e.renderBufferDirect(F,null,q,Me,A,V),A.onAfterShadow(e,A,L,F,q,Me,V)}}}else if(W.visible){const $=m(A,W,h,u);A.onBeforeShadow(e,A,L,F,q,$,null),e.renderBufferDirect(F,null,q,$,A,null),A.onAfterShadow(e,A,L,F,q,$,null)}}const H=A.children;for(let q=0,W=H.length;q<W;q++)_(H[q],L,F,h,u)}function D(A){A.target.removeEventListener("dispose",D);for(const F in E){const h=E[F],u=A.target.uuid;u in h&&(h[u].dispose(),delete h[u])}}}const ru={[vi]:gi,[_i]:pi,[mi]:ui,[Ln]:hi,[gi]:vi,[pi]:_i,[ui]:mi,[hi]:Ln};function au(e,n){function t(){let R=!1;const ne=new dt;let ae=null;const pe=new dt(0,0,0,0);return{setMask:function(Q){ae!==Q&&!R&&(e.colorMask(Q,Q,Q,Q),ae=Q)},setLocked:function(Q){R=Q},setClear:function(Q,Y,_e,Ue,Je){Je===!0&&(Q*=Ue,Y*=Ue,_e*=Ue),ne.set(Q,Y,_e,Ue),pe.equals(ne)===!1&&(e.clearColor(Q,Y,_e,Ue),pe.copy(ne))},reset:function(){R=!1,ae=null,pe.set(-1,0,0,0)}}}function i(){let R=!1,ne=!1,ae=null,pe=null,Q=null;return{setReversed:function(Y){if(ne!==Y){const _e=n.get("EXT_clip_control");Y?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),ne=Y;const Ue=Q;Q=null,this.setClear(Ue)}},getReversed:function(){return ne},setTest:function(Y){Y?Z(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(Y){ae!==Y&&!R&&(e.depthMask(Y),ae=Y)},setFunc:function(Y){if(ne&&(Y=ru[Y]),pe!==Y){switch(Y){case vi:e.depthFunc(e.NEVER);break;case gi:e.depthFunc(e.ALWAYS);break;case _i:e.depthFunc(e.LESS);break;case Ln:e.depthFunc(e.LEQUAL);break;case mi:e.depthFunc(e.EQUAL);break;case hi:e.depthFunc(e.GEQUAL);break;case pi:e.depthFunc(e.GREATER);break;case ui:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pe=Y}},setLocked:function(Y){R=Y},setClear:function(Y){Q!==Y&&(ne&&(Y=1-Y),e.clearDepth(Y),Q=Y)},reset:function(){R=!1,ae=null,pe=null,Q=null,ne=!1}}}function a(){let R=!1,ne=null,ae=null,pe=null,Q=null,Y=null,_e=null,Ue=null,Je=null;return{setTest:function(ze){R||(ze?Z(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(ze){ne!==ze&&!R&&(e.stencilMask(ze),ne=ze)},setFunc:function(ze,bt,At){(ae!==ze||pe!==bt||Q!==At)&&(e.stencilFunc(ze,bt,At),ae=ze,pe=bt,Q=At)},setOp:function(ze,bt,At){(Y!==ze||_e!==bt||Ue!==At)&&(e.stencilOp(ze,bt,At),Y=ze,_e=bt,Ue=At)},setLocked:function(ze){R=ze},setClear:function(ze){Je!==ze&&(e.clearStencil(ze),Je=ze)},reset:function(){R=!1,ne=null,ae=null,pe=null,Q=null,Y=null,_e=null,Ue=null,Je=null}}}const r=new t,d=new i,l=new a,v=new WeakMap,E=new WeakMap;let b={},S={},T=new WeakMap,x=[],I=null,y=!1,f=null,o=null,M=null,m=null,_=null,D=null,A=null,L=new We(0,0,0),F=0,h=!1,u=null,P=null,H=null,q=null,W=null;const $=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ie=0;const V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=ie>=1):V.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=ie>=2);let me=null,Me={};const Le=e.getParameter(e.SCISSOR_BOX),Oe=e.getParameter(e.VIEWPORT),Ze=new dt().fromArray(Le),je=new dt().fromArray(Oe);function ke(R,ne,ae,pe){const Q=new Uint8Array(4),Y=e.createTexture();e.bindTexture(R,Y),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let _e=0;_e<ae;_e++)R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY?e.texImage3D(ne,0,e.RGBA,1,1,pe,0,e.RGBA,e.UNSIGNED_BYTE,Q):e.texImage2D(ne+_e,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Q);return Y}const z={};z[e.TEXTURE_2D]=ke(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=ke(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=ke(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=ke(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),d.setClear(1),l.setClear(0),Z(e.DEPTH_TEST),d.setFunc(Ln),B(!1),K(hr),Z(e.CULL_FACE),Xe(Ht);function Z(R){b[R]!==!0&&(e.enable(R),b[R]=!0)}function fe(R){b[R]!==!1&&(e.disable(R),b[R]=!1)}function we(R,ne){return S[R]!==ne?(e.bindFramebuffer(R,ne),S[R]=ne,R===e.DRAW_FRAMEBUFFER&&(S[e.FRAMEBUFFER]=ne),R===e.FRAMEBUFFER&&(S[e.DRAW_FRAMEBUFFER]=ne),!0):!1}function ve(R,ne){let ae=x,pe=!1;if(R){ae=T.get(ne),ae===void 0&&(ae=[],T.set(ne,ae));const Q=R.textures;if(ae.length!==Q.length||ae[0]!==e.COLOR_ATTACHMENT0){for(let Y=0,_e=Q.length;Y<_e;Y++)ae[Y]=e.COLOR_ATTACHMENT0+Y;ae.length=Q.length,pe=!0}}else ae[0]!==e.BACK&&(ae[0]=e.BACK,pe=!0);pe&&e.drawBuffers(ae)}function Fe(R){return I!==R?(e.useProgram(R),I=R,!0):!1}const ot={[nn]:e.FUNC_ADD,[lo]:e.FUNC_SUBTRACT,[so]:e.FUNC_REVERSE_SUBTRACT};ot[Es]=e.MIN,ot[Ss]=e.MAX;const g={[Ao]:e.ZERO,[xo]:e.ONE,[To]:e.SRC_COLOR,[Mo]:e.SRC_ALPHA,[So]:e.SRC_ALPHA_SATURATE,[Eo]:e.DST_COLOR,[vo]:e.DST_ALPHA,[go]:e.ONE_MINUS_SRC_COLOR,[_o]:e.ONE_MINUS_SRC_ALPHA,[mo]:e.ONE_MINUS_DST_COLOR,[ho]:e.ONE_MINUS_DST_ALPHA,[po]:e.CONSTANT_COLOR,[uo]:e.ONE_MINUS_CONSTANT_COLOR,[fo]:e.CONSTANT_ALPHA,[co]:e.ONE_MINUS_CONSTANT_ALPHA};function Xe(R,ne,ae,pe,Q,Y,_e,Ue,Je,ze){if(R===Ht){y===!0&&(fe(e.BLEND),y=!1);return}if(y===!1&&(Z(e.BLEND),y=!0),R!==$o){if(R!==f||ze!==h){if((o!==nn||_!==nn)&&(e.blendEquation(e.FUNC_ADD),o=nn,_=nn),ze)switch(R){case wn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case gr:e.blendFunc(e.ONE,e.ONE);break;case _r:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case mr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case wn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case gr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case _r:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mr:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}M=null,m=null,D=null,A=null,L.set(0,0,0),F=0,f=R,h=ze}return}Q=Q||ne,Y=Y||ae,_e=_e||pe,(ne!==o||Q!==_)&&(e.blendEquationSeparate(ot[ne],ot[Q]),o=ne,_=Q),(ae!==M||pe!==m||Y!==D||_e!==A)&&(e.blendFuncSeparate(g[ae],g[pe],g[Y],g[_e]),M=ae,m=pe,D=Y,A=_e),(Ue.equals(L)===!1||Je!==F)&&(e.blendColor(Ue.r,Ue.g,Ue.b,Je),L.copy(Ue),F=Je),f=R,h=!1}function ye(R,ne){R.side===xt?fe(e.CULL_FACE):Z(e.CULL_FACE);let ae=R.side===Tt;ne&&(ae=!ae),B(ae),R.blending===wn&&R.transparent===!1?Xe(Ht):Xe(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),d.setFunc(R.depthFunc),d.setTest(R.depthTest),d.setMask(R.depthWrite),r.setMask(R.colorWrite);const pe=R.stencilWrite;l.setTest(pe),pe&&(l.setMask(R.stencilWriteMask),l.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),l.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ee(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Z(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function B(R){u!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),u=R)}function K(R){R!==Ko?(Z(e.CULL_FACE),R!==P&&(R===hr?e.cullFace(e.BACK):R===qo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):fe(e.CULL_FACE),P=R}function be(R){R!==H&&(X&&e.lineWidth(R),H=R)}function ee(R,ne,ae){R?(Z(e.POLYGON_OFFSET_FILL),(q!==ne||W!==ae)&&(e.polygonOffset(ne,ae),q=ne,W=ae)):fe(e.POLYGON_OFFSET_FILL)}function Ae(R){R?Z(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function Ge(R){R===void 0&&(R=e.TEXTURE0+$-1),me!==R&&(e.activeTexture(R),me=R)}function Qe(R,ne,ae){ae===void 0&&(me===null?ae=e.TEXTURE0+$-1:ae=me);let pe=Me[ae];pe===void 0&&(pe={type:void 0,texture:void 0},Me[ae]=pe),(pe.type!==R||pe.texture!==ne)&&(me!==ae&&(e.activeTexture(ae),me=ae),e.bindTexture(R,ne||z[R]),pe.type=R,pe.texture=ne)}function p(){const R=Me[me];R!==void 0&&R.type!==void 0&&(e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function s(){try{e.compressedTexImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function U(){try{e.compressedTexImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function k(){try{e.texSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function j(){try{e.texSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function G(){try{e.compressedTexSubImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function re(){try{e.texStorage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ge(){try{e.texStorage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ee(){try{e.texImage2D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function te(){try{e.texImage3D(...arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ce(R){Ze.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),Ze.copy(R))}function Pe(R){je.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),je.copy(R))}function Se(R,ne){let ae=E.get(ne);ae===void 0&&(ae=new WeakMap,E.set(ne,ae));let pe=ae.get(R);pe===void 0&&(pe=e.getUniformBlockIndex(ne,R.name),ae.set(R,pe))}function se(R,ne){const pe=E.get(ne).get(R);v.get(ne)!==pe&&(e.uniformBlockBinding(ne,pe,R.__bindingPointIndex),v.set(ne,pe))}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),b={},me=null,Me={},S={},T=new WeakMap,x=[],I=null,y=!1,f=null,o=null,M=null,m=null,_=null,D=null,A=null,L=new We(0,0,0),F=0,h=!1,u=null,P=null,H=null,q=null,W=null,Ze.set(0,0,e.canvas.width,e.canvas.height),je.set(0,0,e.canvas.width,e.canvas.height),r.reset(),d.reset(),l.reset()}return{buffers:{color:r,depth:d,stencil:l},enable:Z,disable:fe,bindFramebuffer:we,drawBuffers:ve,useProgram:Fe,setBlending:Xe,setMaterial:ye,setFlipSided:B,setCullFace:K,setLineWidth:be,setPolygonOffset:ee,setScissorTest:Ae,activeTexture:Ge,bindTexture:Qe,unbindTexture:p,compressedTexImage2D:s,compressedTexImage3D:U,texImage2D:Ee,texImage3D:te,updateUBOMapping:Se,uniformBlockBinding:se,texStorage2D:re,texStorage3D:ge,texSubImage2D:k,texSubImage3D:j,compressedTexSubImage2D:G,compressedTexSubImage3D:Te,scissor:ce,viewport:Pe,reset:Ie}}function ou(e,n,t,i,a,r,d){const l=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,v=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),E=new Ke,b=new WeakMap;let S;const T=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function I(p,s){return x?new OffscreenCanvas(p,s):ms("canvas")}function y(p,s,U){let k=1;const j=Qe(p);if((j.width>U||j.height>U)&&(k=U/Math.max(j.width,j.height)),k<1)if(typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&p instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&p instanceof ImageBitmap||typeof VideoFrame<"u"&&p instanceof VideoFrame){const G=Math.floor(k*j.width),Te=Math.floor(k*j.height);S===void 0&&(S=I(G,Te));const re=s?I(G,Te):S;return re.width=G,re.height=Te,re.getContext("2d").drawImage(p,0,0,G,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+G+"x"+Te+")."),re}else return"data"in p&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),p;return p}function f(p){return p.generateMipmaps}function o(p){e.generateMipmap(p)}function M(p){return p.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:p.isWebGL3DRenderTarget?e.TEXTURE_3D:p.isWebGLArrayRenderTarget||p.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function m(p,s,U,k,j=!1){if(p!==null){if(e[p]!==void 0)return e[p];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+p+"'")}let G=s;if(s===e.RED&&(U===e.FLOAT&&(G=e.R32F),U===e.HALF_FLOAT&&(G=e.R16F),U===e.UNSIGNED_BYTE&&(G=e.R8)),s===e.RED_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.R8UI),U===e.UNSIGNED_SHORT&&(G=e.R16UI),U===e.UNSIGNED_INT&&(G=e.R32UI),U===e.BYTE&&(G=e.R8I),U===e.SHORT&&(G=e.R16I),U===e.INT&&(G=e.R32I)),s===e.RG&&(U===e.FLOAT&&(G=e.RG32F),U===e.HALF_FLOAT&&(G=e.RG16F),U===e.UNSIGNED_BYTE&&(G=e.RG8)),s===e.RG_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.RG8UI),U===e.UNSIGNED_SHORT&&(G=e.RG16UI),U===e.UNSIGNED_INT&&(G=e.RG32UI),U===e.BYTE&&(G=e.RG8I),U===e.SHORT&&(G=e.RG16I),U===e.INT&&(G=e.RG32I)),s===e.RGB_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.RGB8UI),U===e.UNSIGNED_SHORT&&(G=e.RGB16UI),U===e.UNSIGNED_INT&&(G=e.RGB32UI),U===e.BYTE&&(G=e.RGB8I),U===e.SHORT&&(G=e.RGB16I),U===e.INT&&(G=e.RGB32I)),s===e.RGBA_INTEGER&&(U===e.UNSIGNED_BYTE&&(G=e.RGBA8UI),U===e.UNSIGNED_SHORT&&(G=e.RGBA16UI),U===e.UNSIGNED_INT&&(G=e.RGBA32UI),U===e.BYTE&&(G=e.RGBA8I),U===e.SHORT&&(G=e.RGBA16I),U===e.INT&&(G=e.RGBA32I)),s===e.RGB&&(U===e.UNSIGNED_INT_5_9_9_9_REV&&(G=e.RGB9_E5),U===e.UNSIGNED_INT_10F_11F_11F_REV&&(G=e.R11F_G11F_B10F)),s===e.RGBA){const Te=j?Da:at.getTransfer(k);U===e.FLOAT&&(G=e.RGBA32F),U===e.HALF_FLOAT&&(G=e.RGBA16F),U===e.UNSIGNED_BYTE&&(G=Te===tt?e.SRGB8_ALPHA8:e.RGBA8),U===e.UNSIGNED_SHORT_4_4_4_4&&(G=e.RGBA4),U===e.UNSIGNED_SHORT_5_5_5_1&&(G=e.RGB5_A1)}return(G===e.R16F||G===e.R32F||G===e.RG16F||G===e.RG32F||G===e.RGBA16F||G===e.RGBA32F)&&n.get("EXT_color_buffer_float"),G}function _(p,s){let U;return p?s===null||s===fn||s===dn?U=e.DEPTH24_STENCIL8:s===Bt?U=e.DEPTH32F_STENCIL8:s===yn&&(U=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===fn||s===dn?U=e.DEPTH_COMPONENT24:s===Bt?U=e.DEPTH_COMPONENT32F:s===yn&&(U=e.DEPTH_COMPONENT16),U}function D(p,s){return f(p)===!0||p.isFramebufferTexture&&p.minFilter!==sn&&p.minFilter!==Yt?Math.log2(Math.max(s.width,s.height))+1:p.mipmaps!==void 0&&p.mipmaps.length>0?p.mipmaps.length:p.isCompressedTexture&&Array.isArray(p.image)?s.mipmaps.length:1}function A(p){const s=p.target;s.removeEventListener("dispose",A),F(s),s.isVideoTexture&&b.delete(s)}function L(p){const s=p.target;s.removeEventListener("dispose",L),u(s)}function F(p){const s=i.get(p);if(s.__webglInit===void 0)return;const U=p.source,k=T.get(U);if(k){const j=k[s.__cacheKey];j.usedTimes--,j.usedTimes===0&&h(p),Object.keys(k).length===0&&T.delete(U)}i.remove(p)}function h(p){const s=i.get(p);e.deleteTexture(s.__webglTexture);const U=p.source,k=T.get(U);delete k[s.__cacheKey],d.memory.textures--}function u(p){const s=i.get(p);if(p.depthTexture&&(p.depthTexture.dispose(),i.remove(p.depthTexture)),p.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(s.__webglFramebuffer[k]))for(let j=0;j<s.__webglFramebuffer[k].length;j++)e.deleteFramebuffer(s.__webglFramebuffer[k][j]);else e.deleteFramebuffer(s.__webglFramebuffer[k]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[k])}else{if(Array.isArray(s.__webglFramebuffer))for(let k=0;k<s.__webglFramebuffer.length;k++)e.deleteFramebuffer(s.__webglFramebuffer[k]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let k=0;k<s.__webglColorRenderbuffer.length;k++)s.__webglColorRenderbuffer[k]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[k]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}const U=p.textures;for(let k=0,j=U.length;k<j;k++){const G=i.get(U[k]);G.__webglTexture&&(e.deleteTexture(G.__webglTexture),d.memory.textures--),i.remove(U[k])}i.remove(p)}let P=0;function H(){P=0}function q(){const p=P;return p>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+p+" texture units while this GPU supports only "+a.maxTextures),P+=1,p}function W(p){const s=[];return s.push(p.wrapS),s.push(p.wrapT),s.push(p.wrapR||0),s.push(p.magFilter),s.push(p.minFilter),s.push(p.anisotropy),s.push(p.internalFormat),s.push(p.format),s.push(p.type),s.push(p.generateMipmaps),s.push(p.premultiplyAlpha),s.push(p.flipY),s.push(p.unpackAlignment),s.push(p.colorSpace),s.join()}function $(p,s){const U=i.get(p);if(p.isVideoTexture&&Ae(p),p.isRenderTargetTexture===!1&&p.isExternalTexture!==!0&&p.version>0&&U.__version!==p.version){const k=p.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(U,p,s);return}}else p.isExternalTexture&&(U.__webglTexture=p.sourceTexture?p.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,U.__webglTexture,e.TEXTURE0+s)}function X(p,s){const U=i.get(p);if(p.isRenderTargetTexture===!1&&p.version>0&&U.__version!==p.version){z(U,p,s);return}t.bindTexture(e.TEXTURE_2D_ARRAY,U.__webglTexture,e.TEXTURE0+s)}function ie(p,s){const U=i.get(p);if(p.isRenderTargetTexture===!1&&p.version>0&&U.__version!==p.version){z(U,p,s);return}t.bindTexture(e.TEXTURE_3D,U.__webglTexture,e.TEXTURE0+s)}function V(p,s){const U=i.get(p);if(p.version>0&&U.__version!==p.version){Z(U,p,s);return}t.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+s)}const me={[wo]:e.REPEAT,[bo]:e.CLAMP_TO_EDGE,[Ro]:e.MIRRORED_REPEAT},Me={[sn]:e.NEAREST,[Co]:e.NEAREST_MIPMAP_NEAREST,[gn]:e.NEAREST_MIPMAP_LINEAR,[Yt]:e.LINEAR,[Wn]:e.LINEAR_MIPMAP_NEAREST,[rn]:e.LINEAR_MIPMAP_LINEAR},Le={[No]:e.NEVER,[Io]:e.ALWAYS,[Uo]:e.LESS,[Ea]:e.LEQUAL,[yo]:e.EQUAL,[Lo]:e.GEQUAL,[Do]:e.GREATER,[Po]:e.NOTEQUAL};function Oe(p,s){if(s.type===Bt&&n.has("OES_texture_float_linear")===!1&&(s.magFilter===Yt||s.magFilter===Wn||s.magFilter===gn||s.magFilter===rn||s.minFilter===Yt||s.minFilter===Wn||s.minFilter===gn||s.minFilter===rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(p,e.TEXTURE_WRAP_S,me[s.wrapS]),e.texParameteri(p,e.TEXTURE_WRAP_T,me[s.wrapT]),(p===e.TEXTURE_3D||p===e.TEXTURE_2D_ARRAY)&&e.texParameteri(p,e.TEXTURE_WRAP_R,me[s.wrapR]),e.texParameteri(p,e.TEXTURE_MAG_FILTER,Me[s.magFilter]),e.texParameteri(p,e.TEXTURE_MIN_FILTER,Me[s.minFilter]),s.compareFunction&&(e.texParameteri(p,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(p,e.TEXTURE_COMPARE_FUNC,Le[s.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===sn||s.minFilter!==gn&&s.minFilter!==rn||s.type===Bt&&n.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){const U=n.get("EXT_texture_filter_anisotropic");e.texParameterf(p,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,a.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function Ze(p,s){let U=!1;p.__webglInit===void 0&&(p.__webglInit=!0,s.addEventListener("dispose",A));const k=s.source;let j=T.get(k);j===void 0&&(j={},T.set(k,j));const G=W(s);if(G!==p.__cacheKey){j[G]===void 0&&(j[G]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,U=!0),j[G].usedTimes++;const Te=j[p.__cacheKey];Te!==void 0&&(j[p.__cacheKey].usedTimes--,Te.usedTimes===0&&h(s)),p.__cacheKey=G,p.__webglTexture=j[G].texture}return U}function je(p,s,U){return Math.floor(Math.floor(p/U)/s)}function ke(p,s,U,k){const G=p.updateRanges;if(G.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,s.width,s.height,U,k,s.data);else{G.sort((te,ce)=>te.start-ce.start);let Te=0;for(let te=1;te<G.length;te++){const ce=G[Te],Pe=G[te],Se=ce.start+ce.count,se=je(Pe.start,s.width,4),Ie=je(ce.start,s.width,4);Pe.start<=Se+1&&se===Ie&&je(Pe.start+Pe.count-1,s.width,4)===se?ce.count=Math.max(ce.count,Pe.start+Pe.count-ce.start):(++Te,G[Te]=Pe)}G.length=Te+1;const re=e.getParameter(e.UNPACK_ROW_LENGTH),ge=e.getParameter(e.UNPACK_SKIP_PIXELS),Ee=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,s.width);for(let te=0,ce=G.length;te<ce;te++){const Pe=G[te],Se=Math.floor(Pe.start/4),se=Math.ceil(Pe.count/4),Ie=Se%s.width,R=Math.floor(Se/s.width),ne=se,ae=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ie),e.pixelStorei(e.UNPACK_SKIP_ROWS,R),t.texSubImage2D(e.TEXTURE_2D,0,Ie,R,ne,ae,U,k,s.data)}p.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,re),e.pixelStorei(e.UNPACK_SKIP_PIXELS,ge),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ee)}}function z(p,s,U){let k=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(k=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(k=e.TEXTURE_3D);const j=Ze(p,s),G=s.source;t.bindTexture(k,p.__webglTexture,e.TEXTURE0+U);const Te=i.get(G);if(G.version!==Te.__version||j===!0){t.activeTexture(e.TEXTURE0+U);const re=at.getPrimaries(at.workingColorSpace),ge=s.colorSpace===Xt?null:at.getPrimaries(s.colorSpace),Ee=s.colorSpace===Xt||re===ge?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let te=y(s.image,!1,a.maxTextureSize);te=Ge(s,te);const ce=r.convert(s.format,s.colorSpace),Pe=r.convert(s.type);let Se=m(s.internalFormat,ce,Pe,s.colorSpace,s.isVideoTexture);Oe(k,s);let se;const Ie=s.mipmaps,R=s.isVideoTexture!==!0,ne=Te.__version===void 0||j===!0,ae=G.dataReady,pe=D(s,te);if(s.isDepthTexture)Se=_(s.format===Dn,s.type),ne&&(R?t.texStorage2D(e.TEXTURE_2D,1,Se,te.width,te.height):t.texImage2D(e.TEXTURE_2D,0,Se,te.width,te.height,0,ce,Pe,null));else if(s.isDataTexture)if(Ie.length>0){R&&ne&&t.texStorage2D(e.TEXTURE_2D,pe,Se,Ie[0].width,Ie[0].height);for(let Q=0,Y=Ie.length;Q<Y;Q++)se=Ie[Q],R?ae&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,se.width,se.height,ce,Pe,se.data):t.texImage2D(e.TEXTURE_2D,Q,Se,se.width,se.height,0,ce,Pe,se.data);s.generateMipmaps=!1}else R?(ne&&t.texStorage2D(e.TEXTURE_2D,pe,Se,te.width,te.height),ae&&ke(s,te,ce,Pe)):t.texImage2D(e.TEXTURE_2D,0,Se,te.width,te.height,0,ce,Pe,te.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){R&&ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,pe,Se,Ie[0].width,Ie[0].height,te.depth);for(let Q=0,Y=Ie.length;Q<Y;Q++)if(se=Ie[Q],s.format!==Ct)if(ce!==null)if(R){if(ae)if(s.layerUpdates.size>0){const _e=Er(se.width,se.height,s.format,s.type);for(const Ue of s.layerUpdates){const Je=se.data.subarray(Ue*_e/se.data.BYTES_PER_ELEMENT,(Ue+1)*_e/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,Ue,se.width,se.height,1,ce,Je)}s.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,se.width,se.height,te.depth,ce,se.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Q,Se,se.width,se.height,te.depth,0,se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?ae&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Q,0,0,0,se.width,se.height,te.depth,ce,Pe,se.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Q,Se,se.width,se.height,te.depth,0,ce,Pe,se.data)}else{R&&ne&&t.texStorage2D(e.TEXTURE_2D,pe,Se,Ie[0].width,Ie[0].height);for(let Q=0,Y=Ie.length;Q<Y;Q++)se=Ie[Q],s.format!==Ct?ce!==null?R?ae&&t.compressedTexSubImage2D(e.TEXTURE_2D,Q,0,0,se.width,se.height,ce,se.data):t.compressedTexImage2D(e.TEXTURE_2D,Q,Se,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?ae&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,se.width,se.height,ce,Pe,se.data):t.texImage2D(e.TEXTURE_2D,Q,Se,se.width,se.height,0,ce,Pe,se.data)}else if(s.isDataArrayTexture)if(R){if(ne&&t.texStorage3D(e.TEXTURE_2D_ARRAY,pe,Se,te.width,te.height,te.depth),ae)if(s.layerUpdates.size>0){const Q=Er(te.width,te.height,s.format,s.type);for(const Y of s.layerUpdates){const _e=te.data.subarray(Y*Q/te.data.BYTES_PER_ELEMENT,(Y+1)*Q/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Y,te.width,te.height,1,ce,Pe,_e)}s.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ce,Pe,te.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Se,te.width,te.height,te.depth,0,ce,Pe,te.data);else if(s.isData3DTexture)R?(ne&&t.texStorage3D(e.TEXTURE_3D,pe,Se,te.width,te.height,te.depth),ae&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ce,Pe,te.data)):t.texImage3D(e.TEXTURE_3D,0,Se,te.width,te.height,te.depth,0,ce,Pe,te.data);else if(s.isFramebufferTexture){if(ne)if(R)t.texStorage2D(e.TEXTURE_2D,pe,Se,te.width,te.height);else{let Q=te.width,Y=te.height;for(let _e=0;_e<pe;_e++)t.texImage2D(e.TEXTURE_2D,_e,Se,Q,Y,0,ce,Pe,null),Q>>=1,Y>>=1}}else if(Ie.length>0){if(R&&ne){const Q=Qe(Ie[0]);t.texStorage2D(e.TEXTURE_2D,pe,Se,Q.width,Q.height)}for(let Q=0,Y=Ie.length;Q<Y;Q++)se=Ie[Q],R?ae&&t.texSubImage2D(e.TEXTURE_2D,Q,0,0,ce,Pe,se):t.texImage2D(e.TEXTURE_2D,Q,Se,ce,Pe,se);s.generateMipmaps=!1}else if(R){if(ne){const Q=Qe(te);t.texStorage2D(e.TEXTURE_2D,pe,Se,Q.width,Q.height)}ae&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,Pe,te)}else t.texImage2D(e.TEXTURE_2D,0,Se,ce,Pe,te);f(s)&&o(k),Te.__version=G.version,s.onUpdate&&s.onUpdate(s)}p.__version=s.version}function Z(p,s,U){if(s.image.length!==6)return;const k=Ze(p,s),j=s.source;t.bindTexture(e.TEXTURE_CUBE_MAP,p.__webglTexture,e.TEXTURE0+U);const G=i.get(j);if(j.version!==G.__version||k===!0){t.activeTexture(e.TEXTURE0+U);const Te=at.getPrimaries(at.workingColorSpace),re=s.colorSpace===Xt?null:at.getPrimaries(s.colorSpace),ge=s.colorSpace===Xt||Te===re?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const Ee=s.isCompressedTexture||s.image[0].isCompressedTexture,te=s.image[0]&&s.image[0].isDataTexture,ce=[];for(let Y=0;Y<6;Y++)!Ee&&!te?ce[Y]=y(s.image[Y],!0,a.maxCubemapSize):ce[Y]=te?s.image[Y].image:s.image[Y],ce[Y]=Ge(s,ce[Y]);const Pe=ce[0],Se=r.convert(s.format,s.colorSpace),se=r.convert(s.type),Ie=m(s.internalFormat,Se,se,s.colorSpace),R=s.isVideoTexture!==!0,ne=G.__version===void 0||k===!0,ae=j.dataReady;let pe=D(s,Pe);Oe(e.TEXTURE_CUBE_MAP,s);let Q;if(Ee){R&&ne&&t.texStorage2D(e.TEXTURE_CUBE_MAP,pe,Ie,Pe.width,Pe.height);for(let Y=0;Y<6;Y++){Q=ce[Y].mipmaps;for(let _e=0;_e<Q.length;_e++){const Ue=Q[_e];s.format!==Ct?Se!==null?R?ae&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,_e,0,0,Ue.width,Ue.height,Se,Ue.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,_e,Ie,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,_e,0,0,Ue.width,Ue.height,Se,se,Ue.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,_e,Ie,Ue.width,Ue.height,0,Se,se,Ue.data)}}}else{if(Q=s.mipmaps,R&&ne){Q.length>0&&pe++;const Y=Qe(ce[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,pe,Ie,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(te){R?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ce[Y].width,ce[Y].height,Se,se,ce[Y].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ie,ce[Y].width,ce[Y].height,0,Se,se,ce[Y].data);for(let _e=0;_e<Q.length;_e++){const Je=Q[_e].image[Y].image;R?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,_e+1,0,0,Je.width,Je.height,Se,se,Je.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,_e+1,Ie,Je.width,Je.height,0,Se,se,Je.data)}}else{R?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Se,se,ce[Y]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ie,Se,se,ce[Y]);for(let _e=0;_e<Q.length;_e++){const Ue=Q[_e];R?ae&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,_e+1,0,0,Se,se,Ue.image[Y]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,_e+1,Ie,Se,se,Ue.image[Y])}}}f(s)&&o(e.TEXTURE_CUBE_MAP),G.__version=j.version,s.onUpdate&&s.onUpdate(s)}p.__version=s.version}function fe(p,s,U,k,j,G){const Te=r.convert(U.format,U.colorSpace),re=r.convert(U.type),ge=m(U.internalFormat,Te,re,U.colorSpace),Ee=i.get(s),te=i.get(U);if(te.__renderTarget=s,!Ee.__hasExternalTextures){const ce=Math.max(1,s.width>>G),Pe=Math.max(1,s.height>>G);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?t.texImage3D(j,G,ge,ce,Pe,s.depth,0,Te,re,null):t.texImage2D(j,G,ge,ce,Pe,0,Te,re,null)}t.bindFramebuffer(e.FRAMEBUFFER,p),ee(s)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,k,j,te.__webglTexture,0,be(s)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,k,j,te.__webglTexture,G),t.bindFramebuffer(e.FRAMEBUFFER,null)}function we(p,s,U){if(e.bindRenderbuffer(e.RENDERBUFFER,p),s.depthBuffer){const k=s.depthTexture,j=k&&k.isDepthTexture?k.type:null,G=_(s.stencilBuffer,j),Te=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=be(s);ee(s)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,re,G,s.width,s.height):U?e.renderbufferStorageMultisample(e.RENDERBUFFER,re,G,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,G,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Te,e.RENDERBUFFER,p)}else{const k=s.textures;for(let j=0;j<k.length;j++){const G=k[j],Te=r.convert(G.format,G.colorSpace),re=r.convert(G.type),ge=m(G.internalFormat,Te,re,G.colorSpace),Ee=be(s);U&&ee(s)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee,ge,s.width,s.height):ee(s)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee,ge,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,ge,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(p,s){if(s&&s.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,p),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const k=i.get(s.depthTexture);k.__renderTarget=s,(!k.__webglTexture||s.depthTexture.image.width!==s.width||s.depthTexture.image.height!==s.height)&&(s.depthTexture.image.width=s.width,s.depthTexture.image.height=s.height,s.depthTexture.needsUpdate=!0),$(s.depthTexture,0);const j=k.__webglTexture,G=be(s);if(s.depthTexture.format===Ri)ee(s)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(s.depthTexture.format===Dn)ee(s)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Fe(p){const s=i.get(p),U=p.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==p.depthTexture){const k=p.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),k){const j=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,k.removeEventListener("dispose",j)};k.addEventListener("dispose",j),s.__depthDisposeCallback=j}s.__boundDepthTexture=k}if(p.depthTexture&&!s.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");const k=p.texture.mipmaps;k&&k.length>0?ve(s.__webglFramebuffer[0],p):ve(s.__webglFramebuffer,p)}else if(U){s.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[k]),s.__webglDepthbuffer[k]===void 0)s.__webglDepthbuffer[k]=e.createRenderbuffer(),we(s.__webglDepthbuffer[k],p,!1);else{const j=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,G=s.__webglDepthbuffer[k];e.bindRenderbuffer(e.RENDERBUFFER,G),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,G)}}else{const k=p.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),we(s.__webglDepthbuffer,p,!1);else{const j=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,G=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,G),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,G)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function ot(p,s,U){const k=i.get(p);s!==void 0&&fe(k.__webglFramebuffer,p,p.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),U!==void 0&&Fe(p)}function g(p){const s=p.texture,U=i.get(p),k=i.get(s);p.addEventListener("dispose",L);const j=p.textures,G=p.isWebGLCubeRenderTarget===!0,Te=j.length>1;if(Te||(k.__webglTexture===void 0&&(k.__webglTexture=e.createTexture()),k.__version=s.version,d.memory.textures++),G){U.__webglFramebuffer=[];for(let re=0;re<6;re++)if(s.mipmaps&&s.mipmaps.length>0){U.__webglFramebuffer[re]=[];for(let ge=0;ge<s.mipmaps.length;ge++)U.__webglFramebuffer[re][ge]=e.createFramebuffer()}else U.__webglFramebuffer[re]=e.createFramebuffer()}else{if(s.mipmaps&&s.mipmaps.length>0){U.__webglFramebuffer=[];for(let re=0;re<s.mipmaps.length;re++)U.__webglFramebuffer[re]=e.createFramebuffer()}else U.__webglFramebuffer=e.createFramebuffer();if(Te)for(let re=0,ge=j.length;re<ge;re++){const Ee=i.get(j[re]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=e.createTexture(),d.memory.textures++)}if(p.samples>0&&ee(p)===!1){U.__webglMultisampledFramebuffer=e.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let re=0;re<j.length;re++){const ge=j[re];U.__webglColorRenderbuffer[re]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,U.__webglColorRenderbuffer[re]);const Ee=r.convert(ge.format,ge.colorSpace),te=r.convert(ge.type),ce=m(ge.internalFormat,Ee,te,ge.colorSpace,p.isXRRenderTarget===!0),Pe=be(p);e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe,ce,p.width,p.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,U.__webglColorRenderbuffer[re])}e.bindRenderbuffer(e.RENDERBUFFER,null),p.depthBuffer&&(U.__webglDepthRenderbuffer=e.createRenderbuffer(),we(U.__webglDepthRenderbuffer,p,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(G){t.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture),Oe(e.TEXTURE_CUBE_MAP,s);for(let re=0;re<6;re++)if(s.mipmaps&&s.mipmaps.length>0)for(let ge=0;ge<s.mipmaps.length;ge++)fe(U.__webglFramebuffer[re][ge],p,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,ge);else fe(U.__webglFramebuffer[re],p,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);f(s)&&o(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let re=0,ge=j.length;re<ge;re++){const Ee=j[re],te=i.get(Ee);let ce=e.TEXTURE_2D;(p.isWebGL3DRenderTarget||p.isWebGLArrayRenderTarget)&&(ce=p.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ce,te.__webglTexture),Oe(ce,Ee),fe(U.__webglFramebuffer,p,Ee,e.COLOR_ATTACHMENT0+re,ce,0),f(Ee)&&o(ce)}t.unbindTexture()}else{let re=e.TEXTURE_2D;if((p.isWebGL3DRenderTarget||p.isWebGLArrayRenderTarget)&&(re=p.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(re,k.__webglTexture),Oe(re,s),s.mipmaps&&s.mipmaps.length>0)for(let ge=0;ge<s.mipmaps.length;ge++)fe(U.__webglFramebuffer[ge],p,s,e.COLOR_ATTACHMENT0,re,ge);else fe(U.__webglFramebuffer,p,s,e.COLOR_ATTACHMENT0,re,0);f(s)&&o(re),t.unbindTexture()}p.depthBuffer&&Fe(p)}function Xe(p){const s=p.textures;for(let U=0,k=s.length;U<k;U++){const j=s[U];if(f(j)){const G=M(p),Te=i.get(j).__webglTexture;t.bindTexture(G,Te),o(G),t.unbindTexture()}}}const ye=[],B=[];function K(p){if(p.samples>0){if(ee(p)===!1){const s=p.textures,U=p.width,k=p.height;let j=e.COLOR_BUFFER_BIT;const G=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Te=i.get(p),re=s.length>1;if(re)for(let Ee=0;Ee<s.length;Ee++)t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);const ge=p.texture.mipmaps;ge&&ge.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ee=0;Ee<s.length;Ee++){if(p.resolveDepthBuffer&&(p.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),p.stencilBuffer&&p.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),re){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);const te=i.get(s[Ee]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,te,0)}e.blitFramebuffer(0,0,U,k,0,0,U,k,j,e.NEAREST),v===!0&&(ye.length=0,B.length=0,ye.push(e.COLOR_ATTACHMENT0+Ee),p.depthBuffer&&p.resolveDepthBuffer===!1&&(ye.push(G),B.push(G),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,B)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),re)for(let Ee=0;Ee<s.length;Ee++){t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);const te=i.get(s[Ee]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.TEXTURE_2D,te,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(p.depthBuffer&&p.resolveDepthBuffer===!1&&v){const s=p.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function be(p){return Math.min(a.maxSamples,p.samples)}function ee(p){const s=i.get(p);return p.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function Ae(p){const s=d.render.frame;b.get(p)!==s&&(b.set(p,s),p.update())}function Ge(p,s){const U=p.colorSpace,k=p.format,j=p.type;return p.isCompressedTexture===!0||p.isVideoTexture===!0||U!==Fn&&U!==Xt&&(at.getTransfer(U)===tt?(k!==Ct||j!==Vt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),s}function Qe(p){return typeof HTMLImageElement<"u"&&p instanceof HTMLImageElement?(E.width=p.naturalWidth||p.width,E.height=p.naturalHeight||p.height):typeof VideoFrame<"u"&&p instanceof VideoFrame?(E.width=p.displayWidth,E.height=p.displayHeight):(E.width=p.width,E.height=p.height),E}this.allocateTextureUnit=q,this.resetTextureUnits=H,this.setTexture2D=$,this.setTexture2DArray=X,this.setTexture3D=ie,this.setTextureCube=V,this.rebindTextures=ot,this.setupRenderTarget=g,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ee}function su(e,n){function t(i,a=Xt){let r;const d=at.getTransfer(a);if(i===Vt)return e.UNSIGNED_BYTE;if(i===Ma)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ta)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ho)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Go)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vo)return e.BYTE;if(i===ko)return e.SHORT;if(i===yn)return e.UNSIGNED_SHORT;if(i===Aa)return e.INT;if(i===fn)return e.UNSIGNED_INT;if(i===Bt)return e.FLOAT;if(i===On)return e.HALF_FLOAT;if(i===zo)return e.ALPHA;if(i===Wo)return e.RGB;if(i===Ct)return e.RGBA;if(i===Ri)return e.DEPTH_COMPONENT;if(i===Dn)return e.DEPTH_STENCIL;if(i===Xo)return e.RED;if(i===Ra)return e.RED_INTEGER;if(i===Yo)return e.RG;if(i===ba)return e.RG_INTEGER;if(i===wa)return e.RGBA_INTEGER;if(i===Xn||i===Yn||i===Kn||i===qn)if(d===tt)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xn)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xn)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kn)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qn)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gi||i===Vi||i===ki||i===zi)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gi)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vi)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ki)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zi)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wi||i===Xi||i===Yi)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wi||i===Xi)return d===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yi)return d===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ki||i===qi||i===$i||i===Zi||i===ji||i===Qi||i===Ji||i===er||i===tr||i===nr||i===ir||i===rr||i===ar||i===or)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ki)return d===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qi)return d===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$i)return d===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zi)return d===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ji)return d===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qi)return d===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ji)return d===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===er)return d===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tr)return d===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nr)return d===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ir)return d===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rr)return d===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ar)return d===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===or)return d===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sr||i===lr||i===cr)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===sr)return d===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dr||i===fr||i===ur||i===pr)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===dr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const lu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cu=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class du{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new xa(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Lt({vertexShader:lu,fragmentShader:cu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fu extends ro{constructor(n,t){super();const i=this;let a=null,r=1,d=null,l="local-floor",v=1,E=null,b=null,S=null,T=null,x=null,I=null;const y=typeof XRWebGLBinding<"u",f=new du,o={},M=t.getContextAttributes();let m=null,_=null;const D=[],A=[],L=new Ke;let F=null;const h=new $t;h.viewport=new dt;const u=new $t;u.viewport=new dt;const P=[h,u],H=new ao;let q=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Z=D[z];return Z===void 0&&(Z=new zn,D[z]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(z){let Z=D[z];return Z===void 0&&(Z=new zn,D[z]=Z),Z.getGripSpace()},this.getHand=function(z){let Z=D[z];return Z===void 0&&(Z=new zn,D[z]=Z),Z.getHandSpace()};function $(z){const Z=A.indexOf(z.inputSource);if(Z===-1)return;const fe=D[Z];fe!==void 0&&(fe.update(z.inputSource,z.frame,E||d),fe.dispatchEvent({type:z.type,data:z.inputSource}))}function X(){a.removeEventListener("select",$),a.removeEventListener("selectstart",$),a.removeEventListener("selectend",$),a.removeEventListener("squeeze",$),a.removeEventListener("squeezestart",$),a.removeEventListener("squeezeend",$),a.removeEventListener("end",X),a.removeEventListener("inputsourceschange",ie);for(let z=0;z<D.length;z++){const Z=A[z];Z!==null&&(A[z]=null,D[z].disconnect(Z))}q=null,W=null,f.reset();for(const z in o)delete o[z];n.setRenderTarget(m),x=null,T=null,S=null,a=null,_=null,ke.stop(),i.isPresenting=!1,n.setPixelRatio(F),n.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){l=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return E||d},this.setReferenceSpace=function(z){E=z},this.getBaseLayer=function(){return T!==null?T:x},this.getBinding=function(){return S===null&&y&&(S=new XRWebGLBinding(a,t)),S},this.getFrame=function(){return I},this.getSession=function(){return a},this.setSession=async function(z){if(a=z,a!==null){if(m=n.getRenderTarget(),a.addEventListener("select",$),a.addEventListener("selectstart",$),a.addEventListener("selectend",$),a.addEventListener("squeeze",$),a.addEventListener("squeezestart",$),a.addEventListener("squeezeend",$),a.addEventListener("end",X),a.addEventListener("inputsourceschange",ie),M.xrCompatible!==!0&&await t.makeXRCompatible(),F=n.getPixelRatio(),n.getSize(L),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,we=null,ve=null;M.depth&&(ve=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=M.stencil?Dn:Ri,we=M.stencil?dn:fn);const Fe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};S=this.getBinding(),T=S.createProjectionLayer(Fe),a.updateRenderState({layers:[T]}),n.setPixelRatio(1),n.setSize(T.textureWidth,T.textureHeight,!1),_=new jt(T.textureWidth,T.textureHeight,{format:Ct,type:Vt,depthTexture:new va(T.textureWidth,T.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:M.stencil,colorSpace:n.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:T.ignoreDepthValues===!1,resolveStencilBuffer:T.ignoreDepthValues===!1})}else{const fe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(a,t,fe),a.updateRenderState({baseLayer:x}),n.setPixelRatio(1),n.setSize(x.framebufferWidth,x.framebufferHeight,!1),_=new jt(x.framebufferWidth,x.framebufferHeight,{format:Ct,type:Vt,colorSpace:n.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(v),E=null,d=await a.requestReferenceSpace(l),ke.setContext(a),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ie(z){for(let Z=0;Z<z.removed.length;Z++){const fe=z.removed[Z],we=A.indexOf(fe);we>=0&&(A[we]=null,D[we].disconnect(fe))}for(let Z=0;Z<z.added.length;Z++){const fe=z.added[Z];let we=A.indexOf(fe);if(we===-1){for(let Fe=0;Fe<D.length;Fe++)if(Fe>=A.length){A.push(fe),we=Fe;break}else if(A[Fe]===null){A[Fe]=fe,we=Fe;break}if(we===-1)break}const ve=D[we];ve&&ve.connect(fe)}}const V=new de,me=new de;function Me(z,Z,fe){V.setFromMatrixPosition(Z.matrixWorld),me.setFromMatrixPosition(fe.matrixWorld);const we=V.distanceTo(me),ve=Z.projectionMatrix.elements,Fe=fe.projectionMatrix.elements,ot=ve[14]/(ve[10]-1),g=ve[14]/(ve[10]+1),Xe=(ve[9]+1)/ve[5],ye=(ve[9]-1)/ve[5],B=(ve[8]-1)/ve[0],K=(Fe[8]+1)/Fe[0],be=ot*B,ee=ot*K,Ae=we/(-B+K),Ge=Ae*-B;if(Z.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Ge),z.translateZ(Ae),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ve[10]===-1)z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Qe=ot+Ae,p=g+Ae,s=be-Ge,U=ee+(we-Ge),k=Xe*g/p*Qe,j=ye*g/p*Qe;z.projectionMatrix.makePerspective(s,U,k,j,Qe,p),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function Le(z,Z){Z===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Z.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(a===null)return;let Z=z.near,fe=z.far;f.texture!==null&&(f.depthNear>0&&(Z=f.depthNear),f.depthFar>0&&(fe=f.depthFar)),H.near=u.near=h.near=Z,H.far=u.far=h.far=fe,(q!==H.near||W!==H.far)&&(a.updateRenderState({depthNear:H.near,depthFar:H.far}),q=H.near,W=H.far),H.layers.mask=z.layers.mask|6,h.layers.mask=H.layers.mask&3,u.layers.mask=H.layers.mask&5;const we=z.parent,ve=H.cameras;Le(H,we);for(let Fe=0;Fe<ve.length;Fe++)Le(ve[Fe],we);ve.length===2?Me(H,h,u):H.projectionMatrix.copy(h.projectionMatrix),Oe(z,H,we)};function Oe(z,Z,fe){fe===null?z.matrix.copy(Z.matrixWorld):(z.matrix.copy(fe.matrixWorld),z.matrix.invert(),z.matrix.multiply(Z.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=oo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(T===null&&x===null))return v},this.setFoveation=function(z){v=z,T!==null&&(T.fixedFoveation=z),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(H)},this.getCameraTexture=function(z){return o[z]};let Ze=null;function je(z,Z){if(b=Z.getViewerPose(E||d),I=Z,b!==null){const fe=b.views;x!==null&&(n.setRenderTargetFramebuffer(_,x.framebuffer),n.setRenderTarget(_));let we=!1;fe.length!==H.cameras.length&&(H.cameras.length=0,we=!0);for(let g=0;g<fe.length;g++){const Xe=fe[g];let ye=null;if(x!==null)ye=x.getViewport(Xe);else{const K=S.getViewSubImage(T,Xe);ye=K.viewport,g===0&&(n.setRenderTargetTextures(_,K.colorTexture,K.depthStencilTexture),n.setRenderTarget(_))}let B=P[g];B===void 0&&(B=new $t,B.layers.enable(g),B.viewport=new dt,P[g]=B),B.matrix.fromArray(Xe.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(Xe.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(ye.x,ye.y,ye.width,ye.height),g===0&&(H.matrix.copy(B.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),we===!0&&H.cameras.push(B)}const ve=a.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&y){S=i.getBinding();const g=S.getDepthInformation(fe[0]);g&&g.isValid&&g.texture&&f.init(g,a.renderState)}if(ve&&ve.includes("camera-access")&&y){n.state.unbindTexture(),S=i.getBinding();for(let g=0;g<fe.length;g++){const Xe=fe[g].camera;if(Xe){let ye=o[Xe];ye||(ye=new xa,o[Xe]=ye);const B=S.getCameraImage(Xe);ye.sourceTexture=B}}}}for(let fe=0;fe<D.length;fe++){const we=A[fe],ve=D[fe];we!==null&&ve!==void 0&&ve.update(we,Z,E||d)}Ze&&Ze(z,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),I=null}const ke=new Oa;ke.setAnimationLoop(je),this.setAnimationLoop=function(z){Ze=z},this.dispose=function(){}}}const Nt=new Un,uu=new Mt;function pu(e,n){function t(f,o){f.matrixAutoUpdate===!0&&f.updateMatrix(),o.value.copy(f.matrix)}function i(f,o){o.color.getRGB(f.fogColor.value,Pa(e)),o.isFog?(f.fogNear.value=o.near,f.fogFar.value=o.far):o.isFogExp2&&(f.fogDensity.value=o.density)}function a(f,o,M,m,_){o.isMeshBasicMaterial||o.isMeshLambertMaterial?r(f,o):o.isMeshToonMaterial?(r(f,o),S(f,o)):o.isMeshPhongMaterial?(r(f,o),b(f,o)):o.isMeshStandardMaterial?(r(f,o),T(f,o),o.isMeshPhysicalMaterial&&x(f,o,_)):o.isMeshMatcapMaterial?(r(f,o),I(f,o)):o.isMeshDepthMaterial?r(f,o):o.isMeshDistanceMaterial?(r(f,o),y(f,o)):o.isMeshNormalMaterial?r(f,o):o.isLineBasicMaterial?(d(f,o),o.isLineDashedMaterial&&l(f,o)):o.isPointsMaterial?v(f,o,M,m):o.isSpriteMaterial?E(f,o):o.isShadowMaterial?(f.color.value.copy(o.color),f.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}function r(f,o){f.opacity.value=o.opacity,o.color&&f.diffuse.value.copy(o.color),o.emissive&&f.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity),o.map&&(f.map.value=o.map,t(o.map,f.mapTransform)),o.alphaMap&&(f.alphaMap.value=o.alphaMap,t(o.alphaMap,f.alphaMapTransform)),o.bumpMap&&(f.bumpMap.value=o.bumpMap,t(o.bumpMap,f.bumpMapTransform),f.bumpScale.value=o.bumpScale,o.side===Tt&&(f.bumpScale.value*=-1)),o.normalMap&&(f.normalMap.value=o.normalMap,t(o.normalMap,f.normalMapTransform),f.normalScale.value.copy(o.normalScale),o.side===Tt&&f.normalScale.value.negate()),o.displacementMap&&(f.displacementMap.value=o.displacementMap,t(o.displacementMap,f.displacementMapTransform),f.displacementScale.value=o.displacementScale,f.displacementBias.value=o.displacementBias),o.emissiveMap&&(f.emissiveMap.value=o.emissiveMap,t(o.emissiveMap,f.emissiveMapTransform)),o.specularMap&&(f.specularMap.value=o.specularMap,t(o.specularMap,f.specularMapTransform)),o.alphaTest>0&&(f.alphaTest.value=o.alphaTest);const M=n.get(o),m=M.envMap,_=M.envMapRotation;m&&(f.envMap.value=m,Nt.copy(_),Nt.x*=-1,Nt.y*=-1,Nt.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(Nt.y*=-1,Nt.z*=-1),f.envMapRotation.value.setFromMatrix4(uu.makeRotationFromEuler(Nt)),f.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=o.reflectivity,f.ior.value=o.ior,f.refractionRatio.value=o.refractionRatio),o.lightMap&&(f.lightMap.value=o.lightMap,f.lightMapIntensity.value=o.lightMapIntensity,t(o.lightMap,f.lightMapTransform)),o.aoMap&&(f.aoMap.value=o.aoMap,f.aoMapIntensity.value=o.aoMapIntensity,t(o.aoMap,f.aoMapTransform))}function d(f,o){f.diffuse.value.copy(o.color),f.opacity.value=o.opacity,o.map&&(f.map.value=o.map,t(o.map,f.mapTransform))}function l(f,o){f.dashSize.value=o.dashSize,f.totalSize.value=o.dashSize+o.gapSize,f.scale.value=o.scale}function v(f,o,M,m){f.diffuse.value.copy(o.color),f.opacity.value=o.opacity,f.size.value=o.size*M,f.scale.value=m*.5,o.map&&(f.map.value=o.map,t(o.map,f.uvTransform)),o.alphaMap&&(f.alphaMap.value=o.alphaMap,t(o.alphaMap,f.alphaMapTransform)),o.alphaTest>0&&(f.alphaTest.value=o.alphaTest)}function E(f,o){f.diffuse.value.copy(o.color),f.opacity.value=o.opacity,f.rotation.value=o.rotation,o.map&&(f.map.value=o.map,t(o.map,f.mapTransform)),o.alphaMap&&(f.alphaMap.value=o.alphaMap,t(o.alphaMap,f.alphaMapTransform)),o.alphaTest>0&&(f.alphaTest.value=o.alphaTest)}function b(f,o){f.specular.value.copy(o.specular),f.shininess.value=Math.max(o.shininess,1e-4)}function S(f,o){o.gradientMap&&(f.gradientMap.value=o.gradientMap)}function T(f,o){f.metalness.value=o.metalness,o.metalnessMap&&(f.metalnessMap.value=o.metalnessMap,t(o.metalnessMap,f.metalnessMapTransform)),f.roughness.value=o.roughness,o.roughnessMap&&(f.roughnessMap.value=o.roughnessMap,t(o.roughnessMap,f.roughnessMapTransform)),o.envMap&&(f.envMapIntensity.value=o.envMapIntensity)}function x(f,o,M){f.ior.value=o.ior,o.sheen>0&&(f.sheenColor.value.copy(o.sheenColor).multiplyScalar(o.sheen),f.sheenRoughness.value=o.sheenRoughness,o.sheenColorMap&&(f.sheenColorMap.value=o.sheenColorMap,t(o.sheenColorMap,f.sheenColorMapTransform)),o.sheenRoughnessMap&&(f.sheenRoughnessMap.value=o.sheenRoughnessMap,t(o.sheenRoughnessMap,f.sheenRoughnessMapTransform))),o.clearcoat>0&&(f.clearcoat.value=o.clearcoat,f.clearcoatRoughness.value=o.clearcoatRoughness,o.clearcoatMap&&(f.clearcoatMap.value=o.clearcoatMap,t(o.clearcoatMap,f.clearcoatMapTransform)),o.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=o.clearcoatRoughnessMap,t(o.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),o.clearcoatNormalMap&&(f.clearcoatNormalMap.value=o.clearcoatNormalMap,t(o.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(o.clearcoatNormalScale),o.side===Tt&&f.clearcoatNormalScale.value.negate())),o.dispersion>0&&(f.dispersion.value=o.dispersion),o.iridescence>0&&(f.iridescence.value=o.iridescence,f.iridescenceIOR.value=o.iridescenceIOR,f.iridescenceThicknessMinimum.value=o.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=o.iridescenceThicknessRange[1],o.iridescenceMap&&(f.iridescenceMap.value=o.iridescenceMap,t(o.iridescenceMap,f.iridescenceMapTransform)),o.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=o.iridescenceThicknessMap,t(o.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),o.transmission>0&&(f.transmission.value=o.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),o.transmissionMap&&(f.transmissionMap.value=o.transmissionMap,t(o.transmissionMap,f.transmissionMapTransform)),f.thickness.value=o.thickness,o.thicknessMap&&(f.thicknessMap.value=o.thicknessMap,t(o.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=o.attenuationDistance,f.attenuationColor.value.copy(o.attenuationColor)),o.anisotropy>0&&(f.anisotropyVector.value.set(o.anisotropy*Math.cos(o.anisotropyRotation),o.anisotropy*Math.sin(o.anisotropyRotation)),o.anisotropyMap&&(f.anisotropyMap.value=o.anisotropyMap,t(o.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=o.specularIntensity,f.specularColor.value.copy(o.specularColor),o.specularColorMap&&(f.specularColorMap.value=o.specularColorMap,t(o.specularColorMap,f.specularColorMapTransform)),o.specularIntensityMap&&(f.specularIntensityMap.value=o.specularIntensityMap,t(o.specularIntensityMap,f.specularIntensityMapTransform))}function I(f,o){o.matcap&&(f.matcap.value=o.matcap)}function y(f,o){const M=n.get(o).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function hu(e,n,t,i){let a={},r={},d=[];const l=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function v(M,m){const _=m.program;i.uniformBlockBinding(M,_)}function E(M,m){let _=a[M.id];_===void 0&&(I(M),_=b(M),a[M.id]=_,M.addEventListener("dispose",f));const D=m.program;i.updateUBOMapping(M,D);const A=n.render.frame;r[M.id]!==A&&(T(M),r[M.id]=A)}function b(M){const m=S();M.__bindingPointIndex=m;const _=e.createBuffer(),D=M.__size,A=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,D,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,m,_),_}function S(){for(let M=0;M<l;M++)if(d.indexOf(M)===-1)return d.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function T(M){const m=a[M.id],_=M.uniforms,D=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,m);for(let A=0,L=_.length;A<L;A++){const F=Array.isArray(_[A])?_[A]:[_[A]];for(let h=0,u=F.length;h<u;h++){const P=F[h];if(x(P,A,h,D)===!0){const H=P.__offset,q=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let $=0;$<q.length;$++){const X=q[$],ie=y(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,e.bufferSubData(e.UNIFORM_BUFFER,H+W,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,W),W+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,H,P.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function x(M,m,_,D){const A=M.value,L=m+"_"+_;if(D[L]===void 0)return typeof A=="number"||typeof A=="boolean"?D[L]=A:D[L]=A.clone(),!0;{const F=D[L];if(typeof A=="number"||typeof A=="boolean"){if(F!==A)return D[L]=A,!0}else if(F.equals(A)===!1)return F.copy(A),!0}return!1}function I(M){const m=M.uniforms;let _=0;const D=16;for(let L=0,F=m.length;L<F;L++){const h=Array.isArray(m[L])?m[L]:[m[L]];for(let u=0,P=h.length;u<P;u++){const H=h[u],q=Array.isArray(H.value)?H.value:[H.value];for(let W=0,$=q.length;W<$;W++){const X=q[W],ie=y(X),V=_%D,me=V%ie.boundary,Me=V+me;_+=me,Me!==0&&D-Me<ie.storage&&(_+=D-Me),H.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=ie.storage}}}const A=_%D;return A>0&&(_+=D-A),M.__size=_,M.__cache={},this}function y(M){const m={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(m.boundary=4,m.storage=4):M.isVector2?(m.boundary=8,m.storage=8):M.isVector3||M.isColor?(m.boundary=16,m.storage=12):M.isVector4?(m.boundary=16,m.storage=16):M.isMatrix3?(m.boundary=48,m.storage=48):M.isMatrix4?(m.boundary=64,m.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),m}function f(M){const m=M.target;m.removeEventListener("dispose",f);const _=d.indexOf(m.__bindingPointIndex);d.splice(_,1),e.deleteBuffer(a[m.id]),delete a[m.id],delete r[m.id]}function o(){for(const M in a)e.deleteBuffer(a[M]);d=[],a={},r={}}return{bind:v,update:E,dispose:o}}class mu{constructor(n={}){const{canvas:t=to(),context:i=null,depth:a=!0,stencil:r=!1,alpha:d=!1,antialias:l=!1,premultipliedAlpha:v=!0,preserveDrawingBuffer:E=!1,powerPreference:b="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:T=!1}=n;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=d;const I=new Uint32Array(4),y=new Int32Array(4);let f=null,o=null;const M=[],m=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let D=!1;this._outputColorSpace=_a;let A=0,L=0,F=null,h=-1,u=null;const P=new dt,H=new dt;let q=null;const W=new We(0);let $=0,X=t.width,ie=t.height,V=1,me=null,Me=null;const Le=new dt(0,0,X,ie),Oe=new dt(0,0,X,ie);let Ze=!1;const je=new ga;let ke=!1,z=!1;const Z=new Mt,fe=new de,we=new dt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Fe=!1;function ot(){return F===null?V:1}let g=i;function Xe(c,w){return t.getContext(c,w)}try{const c={alpha:!0,depth:a,stencil:r,antialias:l,premultipliedAlpha:v,preserveDrawingBuffer:E,powerPreference:b,failIfMajorPerformanceCaveat:S};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${no}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",Q,!1),g===null){const w="webgl2";if(g=Xe(w,c),g===null)throw Xe(w)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(c){throw console.error("THREE.WebGLRenderer: "+c.message),c}let ye,B,K,be,ee,Ae,Ge,Qe,p,s,U,k,j,G,Te,re,ge,Ee,te,ce,Pe,Se,se,Ie;function R(){ye=new Ad(g),ye.init(),Se=new su(g,ye),B=new gd(g,ye,n,Se),K=new au(g,ye),B.reversedDepthBuffer&&T&&K.buffers.depth.setReversed(!0),be=new wd(g),ee=new Yf,Ae=new ou(g,ye,K,ee,B,Se,be),Ge=new Ed(_),Qe=new xd(_),p=new Us(g),se=new md(g,p),s=new Rd(g,p,be,se),U=new Pd(g,s,p,be),te=new Cd(g,B,Ae),re=new vd(ee),k=new Xf(_,Ge,Qe,ye,B,se,re),j=new pu(_,ee),G=new qf,Te=new eu(ye),Ee=new hd(_,Ge,Qe,K,U,x,v),ge=new iu(_,U,B),Ie=new hu(g,be,B,K),ce=new _d(g,ye,be),Pe=new bd(g,ye,be),be.programs=k.programs,_.capabilities=B,_.extensions=ye,_.properties=ee,_.renderLists=G,_.shadowMap=ge,_.state=K,_.info=be}R();const ne=new fu(_,g);this.xr=ne,this.getContext=function(){return g},this.getContextAttributes=function(){return g.getContextAttributes()},this.forceContextLoss=function(){const c=ye.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){const c=ye.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(c){c!==void 0&&(V=c,this.setSize(X,ie,!1))},this.getSize=function(c){return c.set(X,ie)},this.setSize=function(c,w,N=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=c,ie=w,t.width=Math.floor(c*V),t.height=Math.floor(w*V),N===!0&&(t.style.width=c+"px",t.style.height=w+"px"),this.setViewport(0,0,c,w)},this.getDrawingBufferSize=function(c){return c.set(X*V,ie*V).floor()},this.setDrawingBufferSize=function(c,w,N){X=c,ie=w,V=N,t.width=Math.floor(c*N),t.height=Math.floor(w*N),this.setViewport(0,0,c,w)},this.getCurrentViewport=function(c){return c.copy(P)},this.getViewport=function(c){return c.copy(Le)},this.setViewport=function(c,w,N,O){c.isVector4?Le.set(c.x,c.y,c.z,c.w):Le.set(c,w,N,O),K.viewport(P.copy(Le).multiplyScalar(V).round())},this.getScissor=function(c){return c.copy(Oe)},this.setScissor=function(c,w,N,O){c.isVector4?Oe.set(c.x,c.y,c.z,c.w):Oe.set(c,w,N,O),K.scissor(H.copy(Oe).multiplyScalar(V).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(c){K.setScissorTest(Ze=c)},this.setOpaqueSort=function(c){me=c},this.setTransparentSort=function(c){Me=c},this.getClearColor=function(c){return c.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(c=!0,w=!0,N=!0){let O=0;if(c){let C=!1;if(F!==null){const J=F.texture.format;C=J===wa||J===ba||J===Ra}if(C){const J=F.texture.type,le=J===Vt||J===fn||J===yn||J===dn||J===Ma||J===Ta,he=Ee.getClearColor(),ue=Ee.getClearAlpha(),Ce=he.r,De=he.g,xe=he.b;le?(I[0]=Ce,I[1]=De,I[2]=xe,I[3]=ue,g.clearBufferuiv(g.COLOR,0,I)):(y[0]=Ce,y[1]=De,y[2]=xe,y[3]=ue,g.clearBufferiv(g.COLOR,0,y))}else O|=g.COLOR_BUFFER_BIT}w&&(O|=g.DEPTH_BUFFER_BIT),N&&(O|=g.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),g.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),Ee.dispose(),G.dispose(),Te.dispose(),ee.dispose(),Ge.dispose(),Qe.dispose(),U.dispose(),se.dispose(),Ie.dispose(),k.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",At),ne.removeEventListener("sessionend",Ui),yt.stop()};function ae(c){c.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const c=be.autoReset,w=ge.enabled,N=ge.autoUpdate,O=ge.needsUpdate,C=ge.type;R(),be.autoReset=c,ge.enabled=w,ge.autoUpdate=N,ge.needsUpdate=O,ge.type=C}function Q(c){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}function Y(c){const w=c.target;w.removeEventListener("dispose",Y),_e(w)}function _e(c){Ue(c),ee.remove(c)}function Ue(c){const w=ee.get(c).programs;w!==void 0&&(w.forEach(function(N){k.releaseProgram(N)}),c.isShaderMaterial&&k.releaseShaderCache(c))}this.renderBufferDirect=function(c,w,N,O,C,J){w===null&&(w=ve);const le=C.isMesh&&C.matrixWorld.determinant()<0,he=$a(c,w,N,O,C);K.setMaterial(O,le);let ue=N.index,Ce=1;if(O.wireframe===!0){if(ue=s.getWireframeAttribute(N),ue===void 0)return;Ce=2}const De=N.drawRange,xe=N.attributes.position;let Be=De.start*Ce,Ye=(De.start+De.count)*Ce;J!==null&&(Be=Math.max(Be,J.start*Ce),Ye=Math.min(Ye,(J.start+J.count)*Ce)),ue!==null?(Be=Math.max(Be,0),Ye=Math.min(Ye,ue.count)):xe!=null&&(Be=Math.max(Be,0),Ye=Math.min(Ye,xe.count));const rt=Ye-Be;if(rt<0||rt===1/0)return;se.setup(C,O,he,N,ue);let et,$e=ce;if(ue!==null&&(et=p.get(ue),$e=Pe,$e.setIndex(et)),C.isMesh)O.wireframe===!0?(K.setLineWidth(O.wireframeLinewidth*ot()),$e.setMode(g.LINES)):$e.setMode(g.TRIANGLES);else if(C.isLine){let Re=O.linewidth;Re===void 0&&(Re=1),K.setLineWidth(Re*ot()),C.isLineSegments?$e.setMode(g.LINES):C.isLineLoop?$e.setMode(g.LINE_LOOP):$e.setMode(g.LINE_STRIP)}else C.isPoints?$e.setMode(g.POINTS):C.isSprite&&$e.setMode(g.TRIANGLES);if(C.isBatchedMesh)if(C._multiDrawInstances!==null)fi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$e.renderMultiDrawInstances(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount,C._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))$e.renderMultiDraw(C._multiDrawStarts,C._multiDrawCounts,C._multiDrawCount);else{const Re=C._multiDrawStarts,nt=C._multiDrawCounts,Ve=C._multiDrawCount,_t=ue?p.get(ue).bytesPerElement:1,kt=ee.get(O).currentProgram.getUniforms();for(let gt=0;gt<Ve;gt++)kt.setValue(g,"_gl_DrawID",gt),$e.render(Re[gt]/_t,nt[gt])}else if(C.isInstancedMesh)$e.renderInstances(Be,rt,C.count);else if(N.isInstancedBufferGeometry){const Re=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,nt=Math.min(N.instanceCount,Re);$e.renderInstances(Be,rt,nt)}else $e.render(Be,rt)};function Je(c,w,N){c.transparent===!0&&c.side===xt&&c.forceSinglePass===!1?(c.side=Tt,c.needsUpdate=!0,_n(c,w,N),c.side=cn,c.needsUpdate=!0,_n(c,w,N),c.side=xt):_n(c,w,N)}this.compile=function(c,w,N=null){N===null&&(N=c),o=Te.get(N),o.init(w),m.push(o),N.traverseVisible(function(C){C.isLight&&C.layers.test(w.layers)&&(o.pushLight(C),C.castShadow&&o.pushShadow(C))}),c!==N&&c.traverseVisible(function(C){C.isLight&&C.layers.test(w.layers)&&(o.pushLight(C),C.castShadow&&o.pushShadow(C))}),o.setupLights();const O=new Set;return c.traverse(function(C){if(!(C.isMesh||C.isPoints||C.isLine||C.isSprite))return;const J=C.material;if(J)if(Array.isArray(J))for(let le=0;le<J.length;le++){const he=J[le];Je(he,N,C),O.add(he)}else Je(J,N,C),O.add(J)}),o=m.pop(),O},this.compileAsync=function(c,w,N=null){const O=this.compile(c,w,N);return new Promise(C=>{function J(){if(O.forEach(function(le){ee.get(le).currentProgram.isReady()&&O.delete(le)}),O.size===0){C(c);return}setTimeout(J,10)}ye.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let ze=null;function bt(c){ze&&ze(c)}function At(){yt.stop()}function Ui(){yt.start()}const yt=new Oa;yt.setAnimationLoop(bt),typeof self<"u"&&yt.setContext(self),this.setAnimationLoop=function(c){ze=c,ne.setAnimationLoop(c),c===null?yt.stop():yt.start()},ne.addEventListener("sessionstart",At),ne.addEventListener("sessionend",Ui),this.render=function(c,w){if(w!==void 0&&w.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(w),w=ne.getCamera()),c.isScene===!0&&c.onBeforeRender(_,c,w,F),o=Te.get(c,m.length),o.init(w),m.push(o),Z.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),je.setFromProjectionMatrix(Z,Hi,w.reversedDepth),z=this.localClippingEnabled,ke=re.init(this.clippingPlanes,z),f=G.get(c,M.length),f.init(),M.push(f),ne.enabled===!0&&ne.isPresenting===!0){const J=_.xr.getDepthSensingMesh();J!==null&&Vn(J,w,-1/0,_.sortObjects)}Vn(c,w,0,_.sortObjects),f.finish(),_.sortObjects===!0&&f.sort(me,Me),Fe=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Fe&&Ee.addToRenderList(f,c),this.info.render.frame++,ke===!0&&re.beginShadows();const N=o.state.shadowsArray;ge.render(N,c,w),ke===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const O=f.opaque,C=f.transmissive;if(o.setupLights(),w.isArrayCamera){const J=w.cameras;if(C.length>0)for(let le=0,he=J.length;le<he;le++){const ue=J[le];Ni(O,C,c,ue)}Fe&&Ee.render(c);for(let le=0,he=J.length;le<he;le++){const ue=J[le];Ii(f,c,ue,ue.viewport)}}else C.length>0&&Ni(O,C,c,w),Fe&&Ee.render(c),Ii(f,c,w);F!==null&&L===0&&(Ae.updateMultisampleRenderTarget(F),Ae.updateRenderTargetMipmap(F)),c.isScene===!0&&c.onAfterRender(_,c,w),se.resetDefaultState(),h=-1,u=null,m.pop(),m.length>0?(o=m[m.length-1],ke===!0&&re.setGlobalState(_.clippingPlanes,o.state.camera)):o=null,M.pop(),M.length>0?f=M[M.length-1]:f=null};function Vn(c,w,N,O){if(c.visible===!1)return;if(c.layers.test(w.layers)){if(c.isGroup)N=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(w);else if(c.isLight)o.pushLight(c),c.castShadow&&o.pushShadow(c);else if(c.isSprite){if(!c.frustumCulled||je.intersectsSprite(c)){O&&we.setFromMatrixPosition(c.matrixWorld).applyMatrix4(Z);const le=U.update(c),he=c.material;he.visible&&f.push(c,le,he,N,we.z,null)}}else if((c.isMesh||c.isLine||c.isPoints)&&(!c.frustumCulled||je.intersectsObject(c))){const le=U.update(c),he=c.material;if(O&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),we.copy(c.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),we.copy(le.boundingSphere.center)),we.applyMatrix4(c.matrixWorld).applyMatrix4(Z)),Array.isArray(he)){const ue=le.groups;for(let Ce=0,De=ue.length;Ce<De;Ce++){const xe=ue[Ce],Be=he[xe.materialIndex];Be&&Be.visible&&f.push(c,le,Be,N,we.z,xe)}}else he.visible&&f.push(c,le,he,N,we.z,null)}}const J=c.children;for(let le=0,he=J.length;le<he;le++)Vn(J[le],w,N,O)}function Ii(c,w,N,O){const C=c.opaque,J=c.transmissive,le=c.transparent;o.setupLightsView(N),ke===!0&&re.setGlobalState(_.clippingPlanes,N),O&&K.viewport(P.copy(O)),C.length>0&&mn(C,w,N),J.length>0&&mn(J,w,N),le.length>0&&mn(le,w,N),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Ni(c,w,N,O){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;o.state.transmissionRenderTarget[O.id]===void 0&&(o.state.transmissionRenderTarget[O.id]=new jt(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float")?On:Vt,minFilter:rn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const J=o.state.transmissionRenderTarget[O.id],le=O.viewport||P;J.setSize(le.z*_.transmissionResolutionScale,le.w*_.transmissionResolutionScale);const he=_.getRenderTarget(),ue=_.getActiveCubeFace(),Ce=_.getActiveMipmapLevel();_.setRenderTarget(J),_.getClearColor(W),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),Fe&&Ee.render(N);const De=_.toneMapping;_.toneMapping=Pt;const xe=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),o.setupLightsView(O),ke===!0&&re.setGlobalState(_.clippingPlanes,O),mn(c,N,O),Ae.updateMultisampleRenderTarget(J),Ae.updateRenderTargetMipmap(J),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Ye=0,rt=w.length;Ye<rt;Ye++){const et=w[Ye],$e=et.object,Re=et.geometry,nt=et.material,Ve=et.group;if(nt.side===xt&&$e.layers.test(O.layers)){const _t=nt.side;nt.side=Tt,nt.needsUpdate=!0,Oi($e,N,O,Re,nt,Ve),nt.side=_t,nt.needsUpdate=!0,Be=!0}}Be===!0&&(Ae.updateMultisampleRenderTarget(J),Ae.updateRenderTargetMipmap(J))}_.setRenderTarget(he,ue,Ce),_.setClearColor(W,$),xe!==void 0&&(O.viewport=xe),_.toneMapping=De}function mn(c,w,N){const O=w.isScene===!0?w.overrideMaterial:null;for(let C=0,J=c.length;C<J;C++){const le=c[C],he=le.object,ue=le.geometry,Ce=le.group;let De=le.material;De.allowOverride===!0&&O!==null&&(De=O),he.layers.test(N.layers)&&Oi(he,w,N,ue,De,Ce)}}function Oi(c,w,N,O,C,J){c.onBeforeRender(_,w,N,O,C,J),c.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),C.onBeforeRender(_,w,N,O,c,J),C.transparent===!0&&C.side===xt&&C.forceSinglePass===!1?(C.side=Tt,C.needsUpdate=!0,_.renderBufferDirect(N,w,O,C,c,J),C.side=cn,C.needsUpdate=!0,_.renderBufferDirect(N,w,O,C,c,J),C.side=xt):_.renderBufferDirect(N,w,O,C,c,J),c.onAfterRender(_,w,N,O,C,J)}function _n(c,w,N){w.isScene!==!0&&(w=ve);const O=ee.get(c),C=o.state.lights,J=o.state.shadowsArray,le=C.state.version,he=k.getParameters(c,C.state,J,w,N),ue=k.getProgramCacheKey(he);let Ce=O.programs;O.environment=c.isMeshStandardMaterial?w.environment:null,O.fog=w.fog,O.envMap=(c.isMeshStandardMaterial?Qe:Ge).get(c.envMap||O.environment),O.envMapRotation=O.environment!==null&&c.envMap===null?w.environmentRotation:c.envMapRotation,Ce===void 0&&(c.addEventListener("dispose",Y),Ce=new Map,O.programs=Ce);let De=Ce.get(ue);if(De!==void 0){if(O.currentProgram===De&&O.lightsStateVersion===le)return Bi(c,he),De}else he.uniforms=k.getUniforms(c),c.onBeforeCompile(he,_),De=k.acquireProgram(he,ue),Ce.set(ue,De),O.uniforms=he.uniforms;const xe=O.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&(xe.clippingPlanes=re.uniform),Bi(c,he),O.needsLights=ja(c),O.lightsStateVersion=le,O.needsLights&&(xe.ambientLightColor.value=C.state.ambient,xe.lightProbe.value=C.state.probe,xe.directionalLights.value=C.state.directional,xe.directionalLightShadows.value=C.state.directionalShadow,xe.spotLights.value=C.state.spot,xe.spotLightShadows.value=C.state.spotShadow,xe.rectAreaLights.value=C.state.rectArea,xe.ltc_1.value=C.state.rectAreaLTC1,xe.ltc_2.value=C.state.rectAreaLTC2,xe.pointLights.value=C.state.point,xe.pointLightShadows.value=C.state.pointShadow,xe.hemisphereLights.value=C.state.hemi,xe.directionalShadowMap.value=C.state.directionalShadowMap,xe.directionalShadowMatrix.value=C.state.directionalShadowMatrix,xe.spotShadowMap.value=C.state.spotShadowMap,xe.spotLightMatrix.value=C.state.spotLightMatrix,xe.spotLightMap.value=C.state.spotLightMap,xe.pointShadowMap.value=C.state.pointShadowMap,xe.pointShadowMatrix.value=C.state.pointShadowMatrix),O.currentProgram=De,O.uniformsList=null,De}function Fi(c){if(c.uniformsList===null){const w=c.currentProgram.getUniforms();c.uniformsList=Cn.seqWithValue(w.seq,c.uniforms)}return c.uniformsList}function Bi(c,w){const N=ee.get(c);N.outputColorSpace=w.outputColorSpace,N.batching=w.batching,N.batchingColor=w.batchingColor,N.instancing=w.instancing,N.instancingColor=w.instancingColor,N.instancingMorph=w.instancingMorph,N.skinning=w.skinning,N.morphTargets=w.morphTargets,N.morphNormals=w.morphNormals,N.morphColors=w.morphColors,N.morphTargetsCount=w.morphTargetsCount,N.numClippingPlanes=w.numClippingPlanes,N.numIntersection=w.numClipIntersection,N.vertexAlphas=w.vertexAlphas,N.vertexTangents=w.vertexTangents,N.toneMapping=w.toneMapping}function $a(c,w,N,O,C){w.isScene!==!0&&(w=ve),Ae.resetTextureUnits();const J=w.fog,le=O.isMeshStandardMaterial?w.environment:null,he=F===null?_.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Fn,ue=(O.isMeshStandardMaterial?Qe:Ge).get(O.envMap||le),Ce=O.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,De=!!N.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),xe=!!N.morphAttributes.position,Be=!!N.morphAttributes.normal,Ye=!!N.morphAttributes.color;let rt=Pt;O.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(rt=_.toneMapping);const et=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,$e=et!==void 0?et.length:0,Re=ee.get(O),nt=o.state.lights;if(ke===!0&&(z===!0||c!==u)){const ft=c===u&&O.id===h;re.setState(O,c,ft)}let Ve=!1;O.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==nt.state.version||Re.outputColorSpace!==he||C.isBatchedMesh&&Re.batching===!1||!C.isBatchedMesh&&Re.batching===!0||C.isBatchedMesh&&Re.batchingColor===!0&&C.colorTexture===null||C.isBatchedMesh&&Re.batchingColor===!1&&C.colorTexture!==null||C.isInstancedMesh&&Re.instancing===!1||!C.isInstancedMesh&&Re.instancing===!0||C.isSkinnedMesh&&Re.skinning===!1||!C.isSkinnedMesh&&Re.skinning===!0||C.isInstancedMesh&&Re.instancingColor===!0&&C.instanceColor===null||C.isInstancedMesh&&Re.instancingColor===!1&&C.instanceColor!==null||C.isInstancedMesh&&Re.instancingMorph===!0&&C.morphTexture===null||C.isInstancedMesh&&Re.instancingMorph===!1&&C.morphTexture!==null||Re.envMap!==ue||O.fog===!0&&Re.fog!==J||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==re.numPlanes||Re.numIntersection!==re.numIntersection)||Re.vertexAlphas!==Ce||Re.vertexTangents!==De||Re.morphTargets!==xe||Re.morphNormals!==Be||Re.morphColors!==Ye||Re.toneMapping!==rt||Re.morphTargetsCount!==$e)&&(Ve=!0):(Ve=!0,Re.__version=O.version);let _t=Re.currentProgram;Ve===!0&&(_t=_n(O,w,C));let kt=!1,gt=!1,tn=!1;const it=_t.getUniforms(),Et=Re.uniforms;if(K.useProgram(_t.program)&&(kt=!0,gt=!0,tn=!0),O.id!==h&&(h=O.id,gt=!0),kt||u!==c){K.buffers.depth.getReversed()&&c.reversedDepth!==!0&&(c._reversedDepth=!0,c.updateProjectionMatrix()),it.setValue(g,"projectionMatrix",c.projectionMatrix),it.setValue(g,"viewMatrix",c.matrixWorldInverse);const pt=it.map.cameraPosition;pt!==void 0&&pt.setValue(g,fe.setFromMatrixPosition(c.matrixWorld)),B.logarithmicDepthBuffer&&it.setValue(g,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&it.setValue(g,"isOrthographic",c.isOrthographicCamera===!0),u!==c&&(u=c,gt=!0,tn=!0)}if(C.isSkinnedMesh){it.setOptional(g,C,"bindMatrix"),it.setOptional(g,C,"bindMatrixInverse");const ft=C.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),it.setValue(g,"boneTexture",ft.boneTexture,Ae))}C.isBatchedMesh&&(it.setOptional(g,C,"batchingTexture"),it.setValue(g,"batchingTexture",C._matricesTexture,Ae),it.setOptional(g,C,"batchingIdTexture"),it.setValue(g,"batchingIdTexture",C._indirectTexture,Ae),it.setOptional(g,C,"batchingColorTexture"),C._colorsTexture!==null&&it.setValue(g,"batchingColorTexture",C._colorsTexture,Ae));const St=N.morphAttributes;if((St.position!==void 0||St.normal!==void 0||St.color!==void 0)&&te.update(C,N,_t),(gt||Re.receiveShadow!==C.receiveShadow)&&(Re.receiveShadow=C.receiveShadow,it.setValue(g,"receiveShadow",C.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(Et.envMap.value=ue,Et.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&w.environment!==null&&(Et.envMapIntensity.value=w.environmentIntensity),gt&&(it.setValue(g,"toneMappingExposure",_.toneMappingExposure),Re.needsLights&&Za(Et,tn),J&&O.fog===!0&&j.refreshFogUniforms(Et,J),j.refreshMaterialUniforms(Et,O,V,ie,o.state.transmissionRenderTarget[c.id]),Cn.upload(g,Fi(Re),Et,Ae)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Cn.upload(g,Fi(Re),Et,Ae),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&it.setValue(g,"center",C.center),it.setValue(g,"modelViewMatrix",C.modelViewMatrix),it.setValue(g,"normalMatrix",C.normalMatrix),it.setValue(g,"modelMatrix",C.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const ft=O.uniformsGroups;for(let pt=0,kn=ft.length;pt<kn;pt++){const Ut=ft[pt];Ie.update(Ut,_t),Ie.bind(Ut,_t)}}return _t}function Za(c,w){c.ambientLightColor.needsUpdate=w,c.lightProbe.needsUpdate=w,c.directionalLights.needsUpdate=w,c.directionalLightShadows.needsUpdate=w,c.pointLights.needsUpdate=w,c.pointLightShadows.needsUpdate=w,c.spotLights.needsUpdate=w,c.spotLightShadows.needsUpdate=w,c.rectAreaLights.needsUpdate=w,c.hemisphereLights.needsUpdate=w}function ja(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(c,w,N){const O=ee.get(c);O.__autoAllocateDepthBuffer=c.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),ee.get(c.texture).__webglTexture=w,ee.get(c.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:N,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(c,w){const N=ee.get(c);N.__webglFramebuffer=w,N.__useDefaultFramebuffer=w===void 0};const Qa=g.createFramebuffer();this.setRenderTarget=function(c,w=0,N=0){F=c,A=w,L=N;let O=!0,C=null,J=!1,le=!1;if(c){const ue=ee.get(c);if(ue.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(g.FRAMEBUFFER,null),O=!1;else if(ue.__webglFramebuffer===void 0)Ae.setupRenderTarget(c);else if(ue.__hasExternalTextures)Ae.rebindTextures(c,ee.get(c.texture).__webglTexture,ee.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){const xe=c.depthTexture;if(ue.__boundDepthTexture!==xe){if(xe!==null&&ee.has(xe)&&(c.width!==xe.image.width||c.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(c)}}const Ce=c.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(le=!0);const De=ee.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(De[w])?C=De[w][N]:C=De[w],J=!0):c.samples>0&&Ae.useMultisampledRTT(c)===!1?C=ee.get(c).__webglMultisampledFramebuffer:Array.isArray(De)?C=De[N]:C=De,P.copy(c.viewport),H.copy(c.scissor),q=c.scissorTest}else P.copy(Le).multiplyScalar(V).floor(),H.copy(Oe).multiplyScalar(V).floor(),q=Ze;if(N!==0&&(C=Qa),K.bindFramebuffer(g.FRAMEBUFFER,C)&&O&&K.drawBuffers(c,C),K.viewport(P),K.scissor(H),K.setScissorTest(q),J){const ue=ee.get(c.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_CUBE_MAP_POSITIVE_X+w,ue.__webglTexture,N)}else if(le){const ue=w;for(let Ce=0;Ce<c.textures.length;Ce++){const De=ee.get(c.textures[Ce]);g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0+Ce,De.__webglTexture,N,ue)}}else if(c!==null&&N!==0){const ue=ee.get(c.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,ue.__webglTexture,N)}h=-1},this.readRenderTargetPixels=function(c,w,N,O,C,J,le,he=0){if(!(c&&c.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=ee.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue){K.bindFramebuffer(g.FRAMEBUFFER,ue);try{const Ce=c.textures[he],De=Ce.format,xe=Ce.type;if(!B.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=c.width-O&&N>=0&&N<=c.height-C&&(c.textures.length>1&&g.readBuffer(g.COLOR_ATTACHMENT0+he),g.readPixels(w,N,O,C,Se.convert(De),Se.convert(xe),J))}finally{const Ce=F!==null?ee.get(F).__webglFramebuffer:null;K.bindFramebuffer(g.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(c,w,N,O,C,J,le,he=0){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=ee.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&le!==void 0&&(ue=ue[le]),ue)if(w>=0&&w<=c.width-O&&N>=0&&N<=c.height-C){K.bindFramebuffer(g.FRAMEBUFFER,ue);const Ce=c.textures[he],De=Ce.format,xe=Ce.type;if(!B.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Be=g.createBuffer();g.bindBuffer(g.PIXEL_PACK_BUFFER,Be),g.bufferData(g.PIXEL_PACK_BUFFER,J.byteLength,g.STREAM_READ),c.textures.length>1&&g.readBuffer(g.COLOR_ATTACHMENT0+he),g.readPixels(w,N,O,C,Se.convert(De),Se.convert(xe),0);const Ye=F!==null?ee.get(F).__webglFramebuffer:null;K.bindFramebuffer(g.FRAMEBUFFER,Ye);const rt=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);return g.flush(),await io(g,rt,4),g.bindBuffer(g.PIXEL_PACK_BUFFER,Be),g.getBufferSubData(g.PIXEL_PACK_BUFFER,0,J),g.deleteBuffer(Be),g.deleteSync(rt),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(c,w=null,N=0){const O=Math.pow(2,-N),C=Math.floor(c.image.width*O),J=Math.floor(c.image.height*O),le=w!==null?w.x:0,he=w!==null?w.y:0;Ae.setTexture2D(c,0),g.copyTexSubImage2D(g.TEXTURE_2D,N,0,0,le,he,C,J),K.unbindTexture()};const Ja=g.createFramebuffer(),eo=g.createFramebuffer();this.copyTextureToTexture=function(c,w,N=null,O=null,C=0,J=null){J===null&&(C!==0?(fi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=C,C=0):J=0);let le,he,ue,Ce,De,xe,Be,Ye,rt;const et=c.isCompressedTexture?c.mipmaps[J]:c.image;if(N!==null)le=N.max.x-N.min.x,he=N.max.y-N.min.y,ue=N.isBox3?N.max.z-N.min.z:1,Ce=N.min.x,De=N.min.y,xe=N.isBox3?N.min.z:0;else{const St=Math.pow(2,-C);le=Math.floor(et.width*St),he=Math.floor(et.height*St),c.isDataArrayTexture?ue=et.depth:c.isData3DTexture?ue=Math.floor(et.depth*St):ue=1,Ce=0,De=0,xe=0}O!==null?(Be=O.x,Ye=O.y,rt=O.z):(Be=0,Ye=0,rt=0);const $e=Se.convert(w.format),Re=Se.convert(w.type);let nt;w.isData3DTexture?(Ae.setTexture3D(w,0),nt=g.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(Ae.setTexture2DArray(w,0),nt=g.TEXTURE_2D_ARRAY):(Ae.setTexture2D(w,0),nt=g.TEXTURE_2D),g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,w.flipY),g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),g.pixelStorei(g.UNPACK_ALIGNMENT,w.unpackAlignment);const Ve=g.getParameter(g.UNPACK_ROW_LENGTH),_t=g.getParameter(g.UNPACK_IMAGE_HEIGHT),kt=g.getParameter(g.UNPACK_SKIP_PIXELS),gt=g.getParameter(g.UNPACK_SKIP_ROWS),tn=g.getParameter(g.UNPACK_SKIP_IMAGES);g.pixelStorei(g.UNPACK_ROW_LENGTH,et.width),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,et.height),g.pixelStorei(g.UNPACK_SKIP_PIXELS,Ce),g.pixelStorei(g.UNPACK_SKIP_ROWS,De),g.pixelStorei(g.UNPACK_SKIP_IMAGES,xe);const it=c.isDataArrayTexture||c.isData3DTexture,Et=w.isDataArrayTexture||w.isData3DTexture;if(c.isDepthTexture){const St=ee.get(c),ft=ee.get(w),pt=ee.get(St.__renderTarget),kn=ee.get(ft.__renderTarget);K.bindFramebuffer(g.READ_FRAMEBUFFER,pt.__webglFramebuffer),K.bindFramebuffer(g.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let Ut=0;Ut<ue;Ut++)it&&(g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,ee.get(c).__webglTexture,C,xe+Ut),g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,ee.get(w).__webglTexture,J,rt+Ut)),g.blitFramebuffer(Ce,De,le,he,Be,Ye,le,he,g.DEPTH_BUFFER_BIT,g.NEAREST);K.bindFramebuffer(g.READ_FRAMEBUFFER,null),K.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else if(C!==0||c.isRenderTargetTexture||ee.has(c)){const St=ee.get(c),ft=ee.get(w);K.bindFramebuffer(g.READ_FRAMEBUFFER,Ja),K.bindFramebuffer(g.DRAW_FRAMEBUFFER,eo);for(let pt=0;pt<ue;pt++)it?g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,St.__webglTexture,C,xe+pt):g.framebufferTexture2D(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,St.__webglTexture,C),Et?g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,ft.__webglTexture,J,rt+pt):g.framebufferTexture2D(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,ft.__webglTexture,J),C!==0?g.blitFramebuffer(Ce,De,le,he,Be,Ye,le,he,g.COLOR_BUFFER_BIT,g.NEAREST):Et?g.copyTexSubImage3D(nt,J,Be,Ye,rt+pt,Ce,De,le,he):g.copyTexSubImage2D(nt,J,Be,Ye,Ce,De,le,he);K.bindFramebuffer(g.READ_FRAMEBUFFER,null),K.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else Et?c.isDataTexture||c.isData3DTexture?g.texSubImage3D(nt,J,Be,Ye,rt,le,he,ue,$e,Re,et.data):w.isCompressedArrayTexture?g.compressedTexSubImage3D(nt,J,Be,Ye,rt,le,he,ue,$e,et.data):g.texSubImage3D(nt,J,Be,Ye,rt,le,he,ue,$e,Re,et):c.isDataTexture?g.texSubImage2D(g.TEXTURE_2D,J,Be,Ye,le,he,$e,Re,et.data):c.isCompressedTexture?g.compressedTexSubImage2D(g.TEXTURE_2D,J,Be,Ye,et.width,et.height,$e,et.data):g.texSubImage2D(g.TEXTURE_2D,J,Be,Ye,le,he,$e,Re,et);g.pixelStorei(g.UNPACK_ROW_LENGTH,Ve),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,_t),g.pixelStorei(g.UNPACK_SKIP_PIXELS,kt),g.pixelStorei(g.UNPACK_SKIP_ROWS,gt),g.pixelStorei(g.UNPACK_SKIP_IMAGES,tn),J===0&&w.generateMipmaps&&g.generateMipmap(nt),K.unbindTexture()},this.initRenderTarget=function(c){ee.get(c).__webglFramebuffer===void 0&&Ae.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?Ae.setTextureCube(c,0):c.isData3DTexture?Ae.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?Ae.setTexture2DArray(c,0):Ae.setTexture2D(c,0),K.unbindTexture()},this.resetState=function(){A=0,L=0,F=null,K.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(n),t.unpackColorSpace=at._getUnpackColorSpace()}}const _u=[{key:"three",label:"Local three",description:"Two scenes in one process. Per-pixel halfspace stencil; no transport."},{key:"iframe",label:"Iframe (frame-RPC)",description:"Destination via postMessage; ships color + packed-RGBA depth bitmaps; host composites."},{key:"worker",label:"Web Worker",description:"Destination in a worker via OffscreenCanvas; no DOM."},{key:"netgl",label:"NetGL (command-stream)",description:"Destination's GL calls cross the wire and execute in the host's WebGL2 context."},{key:"netgl-celestiary",label:"NetGL + celestiary",description:"NetGL carrying celestiary (textured planets, custom shaders, RT post-processing)."},{key:"netgl-cesium",label:"NetGL + Cesium",description:"A Cesium globe composited into a three.js host: through a door, or in place of an Earth sphere."},{key:"netgl-deck",label:"NetGL + deck.gl",description:"A cross-origin three.js guest drawn over a deck.gl globe, in deck's clip space, occluded by the Earth."},{key:"cesium-guest",label:"Cesium guest page",description:"celestiary's hosted Cesium globe page as a guest of a three.js host painting on demand; late frames corrected to the camera."}],gu=`
#portal-nav-toggle {
  position: fixed;
  top: 12px;
  right: 12px;
  z-index: 1001;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(4, 9, 18, 0.65);
  border: 1px solid rgba(216, 231, 255, 0.20);
  border-radius: 8px;
  color: #d8e7ff;
  cursor: pointer;
  padding: 0;
  font: inherit;
}
#portal-nav-toggle:hover { background: rgba(93, 169, 255, 0.15); border-color: rgba(93, 169, 255, 0.45); }
#portal-nav-toggle:focus-visible { outline: 2px solid rgba(93, 169, 255, 0.8); outline-offset: 2px; }
#portal-nav-toggle svg { display: block; }

#portal-nav-drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 320px;
  max-width: 85vw;
  z-index: 1000;
  background: rgba(8, 11, 19, 0.94);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  border-left: 1px solid rgba(216, 231, 255, 0.15);
  color: #d8e7ff;
  font-family: Inter, system-ui, sans-serif;
  padding: 60px 22px 24px;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translateX(100%);
  transition: transform 200ms ease;
}
#portal-nav-drawer[aria-hidden="false"] { transform: translateX(0); }

#portal-nav-drawer h2 { font-size: 18px; margin: 0 0 4px; letter-spacing: -0.02em; }
#portal-nav-drawer .portal-nav-subtitle { color: #8fa7c4; font-size: 12px; margin: 0 0 18px; }
#portal-nav-drawer ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
#portal-nav-drawer li { margin: 0; padding: 0; }
#portal-nav-drawer a {
  display: block;
  padding: 10px 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(216, 231, 255, 0.10);
  border-radius: 8px;
  color: inherit;
  text-decoration: none;
  transition: background 120ms ease, border-color 120ms ease;
}
#portal-nav-drawer a:hover { background: rgba(93, 169, 255, 0.10); border-color: rgba(93, 169, 255, 0.45); }
#portal-nav-drawer .portal-nav-current a { background: rgba(93, 169, 255, 0.14); border-color: rgba(93, 169, 255, 0.50); }
#portal-nav-drawer .portal-nav-label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 3px; }
#portal-nav-drawer .portal-nav-desc { display: block; font-size: 12px; color: #8fa7c4; line-height: 1.45; }
#portal-nav-drawer .portal-nav-intro { font-size: 13px; line-height: 1.5; color: #c9c3ea; margin: 0 0 16px; padding: 10px 12px; background: rgba(154, 140, 255, 0.08); border-left: 2px solid rgba(154, 140, 255, 0.55); border-radius: 0 8px 8px 0; }
#portal-nav-drawer .portal-nav-intro a { display: inline; padding: 0; background: transparent; border: none; color: #b7a9ff; text-decoration: underline; text-underline-offset: 2px; white-space: nowrap; }
#portal-nav-drawer .portal-nav-intro a:hover { background: transparent; color: #d6ccff; }
#portal-nav-drawer .portal-nav-intro svg { display: inline-block; vertical-align: -1px; margin-left: 2px; }
#portal-nav-drawer .portal-nav-version { margin: 0 0 16px; display: flex; align-items: center; gap: 10px; font-size: 12px; color: #8fa7c4; min-width: 0; }
#portal-nav-drawer .portal-nav-version select {
  max-width: 100%;
  min-width: 0;
  text-overflow: ellipsis;
  font: 600 12px Inter, system-ui, sans-serif;
  color: #d8e7ff;
  background: rgba(93, 169, 255, 0.14);
  border: 1px solid rgba(93, 169, 255, 0.5);
  border-radius: 8px;
  padding: 5px 8px;
  cursor: pointer;
}
#portal-nav-drawer .portal-nav-repo { margin-top: 22px; font-size: 11px; color: #6d829f; }
#portal-nav-drawer .portal-nav-repo a { background: transparent; border: none; padding: 0; }
#portal-nav-drawer .portal-nav-repo a:hover { background: transparent; }
`,vu='<svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',Eu='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',jr='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',Su=(e,n)=>`../${n}/`,Mu=e=>{const t=location.pathname.replace(/[^/]*$/,"").replace(/[^/]+\/$/,""),i=t.match(/^(.*\/)v\/([^/]+)\/$/);return i?{root:t,siteRoot:i[1],snapshot:i[2]}:{root:t,siteRoot:t,snapshot:null}},Tu=(e,n)=>{const{siteRoot:t,snapshot:i}=Mu(),a=t.replace(/pr-preview\/pr-\d+\/$/,""),r=v=>`${n}/`;let d={};const l=(v,E)=>{e.innerHTML="";const b=[["latest",`latest · ${E}`],...v.map(S=>{const T=d[S]??{};return[S,`v${S}${T.date?` · ${T.date}`:""}`]})];i&&!v.includes(i)&&b.push([i,`v${i} snapshot`]);for(const[S,T]of b){const x=document.createElement("option");x.value=S,x.textContent=T,x.selected=S===(i??"latest"),e.appendChild(x)}};fetch(`${t}v/versions.json`,{cache:"no-cache"}).then(v=>v.ok?v.json():null).then(v=>{v?.versions&&(d=v.meta??{},l(v.versions,v.latest??"main"))}).catch(()=>{}),e.addEventListener("change",()=>{const v=e.value,E=v==="latest"?t:`${a}v/${v}/`,b=v==="latest"||!d[v]?.demos||d[v].demos.includes(n);location.href=b?`${E}${r(v==="latest"?void 0:d[v])}${location.search}${location.hash}`:E})},Qr=e=>e.replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n]),xu=e=>{if(document.getElementById("portal-nav-toggle"))return;const n=document.createElement("style");n.id="portal-nav-styles",n.textContent=gu,document.head.appendChild(n);const t=document.createElement("aside");t.id="portal-nav-drawer",t.setAttribute("aria-hidden","false"),t.setAttribute("aria-label","Portal demos"),t.innerHTML=`
    <h2>Portal demos</h2>
    <p class="portal-nav-subtitle">Same scenes, different wire.</p>
    <p class="portal-nav-intro">Portal links independent 3D web renderers at the GL layer: a guest's WebGL2 calls replay into the host's context, so engines compose without rewriting either. What it is, and where it's going: <a href="../" target="_blank" rel="noopener">the summary and RFC responses${vu}</a></p>
    <label class="portal-nav-version">Version
      <select id="portal-nav-version" aria-label="Site version"><option value="latest" selected>latest</option></select>
    </label>
    <ul>
      ${_u.map(d=>`
        <li${d.key===e?' class="portal-nav-current"':""}>
          <a href="${Su(e,d.key)}"${d.key===e?' aria-current="page"':""}>
            <span class="portal-nav-label">${Qr(d.label)}</span>
            <span class="portal-nav-desc">${Qr(d.description)}</span>
          </a>
        </li>
      `).join("")}
    </ul>
    <p class="portal-nav-repo"><a href="https://github.com/pablo-mayrgundter/portal" target="_blank" rel="noopener">github.com/pablo-mayrgundter/portal</a></p>
  `;const i=document.createElement("button");i.id="portal-nav-toggle",i.type="button",i.setAttribute("aria-label","Close demos menu"),i.setAttribute("aria-expanded","true"),i.setAttribute("aria-controls","portal-nav-drawer"),i.innerHTML=jr,document.body.appendChild(t),document.body.appendChild(i);const a=t.querySelector("#portal-nav-version");a&&Tu(a,e);const r=d=>{t.setAttribute("aria-hidden",d?"false":"true"),i.setAttribute("aria-expanded",d?"true":"false"),i.setAttribute("aria-label",d?"Close demos menu":"Toggle demos menu"),i.innerHTML=d?jr:Eu};i.addEventListener("click",d=>{d.stopPropagation(),r(t.getAttribute("aria-hidden")!=="false")}),document.addEventListener("click",d=>{t.getAttribute("aria-hidden")==="true"||d.target?.closest("#portal-nav-drawer, #portal-nav-toggle")||r(!1)}),document.addEventListener("keydown",d=>{d.key==="Escape"&&t.getAttribute("aria-hidden")==="false"&&r(!1)})},Au=(e,n,t={})=>{const i=t.moveSpeed??4,a=t.lookSensitivity??.0025,r=t.lookKeySpeed??1.5;let d=0,l=0;const v=new Set;Ru(n,(L,F)=>{d-=L*a,l-=F*a}),window.addEventListener("keydown",L=>v.add(L.code)),window.addEventListener("keyup",L=>v.delete(L.code)),wu(v);const E=new de,b=new de,S=new de,T=L=>{v.has("KeyQ")&&(d+=r*L),v.has("KeyE")&&(d-=r*L),v.has("KeyR")&&(l-=r*L),v.has("KeyF")&&(l+=r*L),l=bu(l),e.quaternion.setFromEuler(new Un(l,d,0,"YXZ")),b.set(0,0,-1).applyQuaternion(e.quaternion),S.set(1,0,0).applyQuaternion(e.quaternion),E.set(0,0,0),v.has("KeyW")&&E.add(b),v.has("KeyS")&&E.sub(b),v.has("KeyD")&&E.add(S),v.has("KeyA")&&E.sub(S),E.y=0,E.lengthSq()>0&&(E.normalize().multiplyScalar(i*L),e.position.add(E))},x=new Mt,I=new pn,y=new Un(0,0,0,"YXZ"),f=new de(0,0,0),o=new de,M=new de(0,1,0);return{update:T,setOrientationFromForward:L=>{o.copy(L).normalize(),x.lookAt(f,o,M),I.setFromRotationMatrix(x),y.setFromQuaternion(I,"YXZ"),l=y.x,d=y.y},clearKeys:()=>{v.clear()},getKeys:()=>Array.from(v),setKeys:L=>{v.clear();for(const F of L)v.add(F)}}},Ru=(e,n)=>{let t=null,i=0,a=0;e.addEventListener("pointerdown",d=>{if(t===null&&(t=d.pointerId,i=d.clientX,a=d.clientY,d.pointerType!=="mouse"))try{e.setPointerCapture(d.pointerId)}catch{}});const r=d=>{d.pointerId===t&&(t=null)};window.addEventListener("pointerup",r),window.addEventListener("pointercancel",r),window.addEventListener("pointermove",d=>{if(d.pointerId!==t)return;const l=d.clientX-i,v=d.clientY-a;i=d.clientX,a=d.clientY,n(l,v)})},bu=e=>Math.max(-Math.PI/2+.01,Math.min(Math.PI/2-.01,e)),wu=e=>{if(typeof window>"u")return;const n="ontouchstart"in window||(navigator.maxTouchPoints??0)>0,t=()=>n||window.innerWidth<500;if(t()){Jr(e);return}const i=()=>{t()&&(window.removeEventListener("resize",i),Jr(e))};window.addEventListener("resize",i)},Jr=e=>{const n=document.createElement("div");n.className="wasd-pad",n.setAttribute("aria-label","Movement and look controls"),n.innerHTML=`
    <button type="button" data-key="KeyQ" class="wasd-btn wasd-yaw-left" aria-label="Yaw left">↶</button>
    <button type="button" data-key="KeyW" class="wasd-btn wasd-forward" aria-label="Forward">↑</button>
    <button type="button" data-key="KeyE" class="wasd-btn wasd-yaw-right" aria-label="Yaw right">↷</button>
    <button type="button" data-key="KeyR" class="wasd-btn wasd-pitch-down" aria-label="Pitch down">⇣</button>
    <button type="button" data-key="KeyA" class="wasd-btn wasd-left" aria-label="Left">←</button>
    <button type="button" data-key="KeyS" class="wasd-btn wasd-back" aria-label="Back">↓</button>
    <button type="button" data-key="KeyD" class="wasd-btn wasd-right" aria-label="Right">→</button>
    <button type="button" data-key="KeyF" class="wasd-btn wasd-pitch-up" aria-label="Pitch up">⇡</button>
  `;const t=document.createElement("style");t.textContent=`
    .wasd-pad {
      position: fixed;
      left: 16px;
      bottom: 16px;
      width: min(360px, calc(100vw - 32px));
      height: 168px;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      grid-template-rows: repeat(2, 1fr);
      gap: 6px;
      z-index: 10;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
    }
    .wasd-btn {
      font: 600 22px Inter, system-ui, sans-serif;
      line-height: 1;
      color: #d8e7ff;
      background: rgba(4, 9, 18, 0.55);
      border: 1px solid rgba(216, 231, 255, 0.25);
      border-radius: 12px;
      padding: 0;
      cursor: pointer;
      touch-action: none;
      -webkit-tap-highlight-color: transparent;
    }
    .wasd-btn.is-active {
      background: rgba(93, 169, 255, 0.45);
      border-color: rgba(216, 231, 255, 0.6);
    }
    .wasd-yaw-left   { grid-column: 1; grid-row: 1; }
    .wasd-forward    { grid-column: 2; grid-row: 1; }
    .wasd-yaw-right  { grid-column: 3; grid-row: 1; }
    .wasd-pitch-down { grid-column: 4; grid-row: 1; }
    .wasd-left       { grid-column: 1; grid-row: 2; }
    .wasd-back       { grid-column: 2; grid-row: 2; }
    .wasd-right      { grid-column: 3; grid-row: 2; }
    .wasd-pitch-up   { grid-column: 4; grid-row: 2; }
  `,document.head.appendChild(t),document.body.appendChild(n);for(const i of n.querySelectorAll(".wasd-btn")){const a=i.dataset.key,r=l=>{l.preventDefault(),l.stopPropagation(),e.add(a),i.classList.add("is-active");try{i.setPointerCapture(l.pointerId)}catch{}},d=l=>{l.stopPropagation(),e.delete(a),i.classList.remove("is-active")};i.addEventListener("pointerdown",r),i.addEventListener("pointerup",d),i.addEventListener("pointercancel",d),i.addEventListener("pointerleave",d),i.addEventListener("contextmenu",l=>l.preventDefault())}},Ti=(e,n)=>[e[0]+n[0],e[1]+n[1],e[2]+n[2]],Cu=(e,n)=>[e[0]-n[0],e[1]-n[1],e[2]-n[2]],Pn=(e,n)=>[e[0]*n,e[1]*n,e[2]*n],ni=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2],ea=(e,n)=>[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]],on=e=>{const n=Math.hypot(e[0],e[1],e[2]);return n>0?[e[0]/n,e[1]/n,e[2]/n]:[0,0,1]},ta=e=>{const n=on(e.normal),t=on(e.up),i=on(ea(t,n)),a=on(ea(n,i));return{right:i,up:a,normal:n}},Va=(e,n)=>[ni(e,n.right),ni(e,n.up),ni(e,n.normal)],ka=(e,n)=>Ti(Ti(Pn(n.right,e[0]),Pn(n.up,e[1])),Pn(n.normal,e[2])),za=e=>[-e[0],e[1],-e[2]],na=(e,n,t)=>on(ka(za(Va(e,n)),t)),Pu=(e,n)=>{const t=ta(n.source),i=ta(n.target),a=Cu(e.position,n.source.position),r=Va(a,t),d=Pn(za(r),n.scale),l={position:Ti(n.target.position,ka(d,i))};return e.forward&&(l.forward=na(e.forward,t,i)),e.up&&(l.up=na(e.up,t,i)),l};new bi;new de;new dt;new dt;const Du=(e=new Ke(2,3))=>{const n=new hn(e.x,e.y),t=new Pi({visible:!1}),i=new ut(n,t);return i.name="portal-plane",i.userData.portalSize=e.clone(),i},Lu=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,yu=`
uniform vec3 portalPos;
uniform vec3 portalNormal;
uniform vec3 portalRight;
uniform vec3 portalUp;
uniform float portalHalfW;
uniform float portalHalfH;
uniform vec3 hostCameraPos;
uniform mat4 hostInverseViewProjection;
uniform mat4 hostViewMatrix;
uniform mat4 hostProjectionMatrix;
uniform vec3 destinationBackground;

varying vec2 vUv;

vec3 linearToSRGB(vec3 v) {
  return mix(
    pow(v, vec3(0.41666)) * 1.055 - vec3(0.055),
    v * 12.92,
    vec3(lessThanEqual(v, vec3(0.0031308)))
  );
}

void main() {
  if (dot(hostCameraPos - portalPos, portalNormal) < 0.0) discard;

  vec4 farClipPos = hostInverseViewProjection * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
  vec3 rayDir = normalize(farClipPos.xyz / farClipPos.w - hostCameraPos);

  float denom = dot(rayDir, portalNormal);
  if (denom > -1e-6) discard;
  float t = dot(portalPos - hostCameraPos, portalNormal) / denom;
  if (t < 0.0) discard;

  vec3 hitPos = hostCameraPos + t * rayDir;
  vec3 hitRel = hitPos - portalPos;
  float lx = dot(hitRel, portalRight);
  float ly = dot(hitRel, portalUp);
  if (abs(lx) > portalHalfW || abs(ly) > portalHalfH) discard;

  vec4 hitClip = hostProjectionMatrix * hostViewMatrix * vec4(hitPos, 1.0);
  gl_FragDepth = (hitClip.z / hitClip.w) * 0.5 + 0.5;

  gl_FragColor = vec4(linearToSRGB(destinationBackground), 1.0);
}
`,Jt=1,Uu=(e=Jt)=>{const n={portalPos:{value:new de},portalNormal:{value:new de},portalRight:{value:new de},portalUp:{value:new de},portalHalfW:{value:1},portalHalfH:{value:1.5},hostCameraPos:{value:new de},hostInverseViewProjection:{value:new Mt},hostViewMatrix:{value:new Mt},hostProjectionMatrix:{value:new Mt},destinationBackground:{value:new de(0,0,0)}},t=new Lt({uniforms:n,vertexShader:Lu,fragmentShader:yu,depthTest:!0,depthWrite:!1,side:xt,stencilWrite:!0,stencilFunc:Ua,stencilRef:e,stencilFail:Gt,stencilZFail:Gt,stencilZPass:ya,stencilWriteMask:255}),i=new ut(new hn(2,2),t);i.frustumCulled=!1;const a=new In;a.add(i);const r=new La(-1,1,1,-1,0,1),d=new Mt,l=new de(0,0,1),v=new de(1,0,0),E=new de(0,1,0),b=new pn;return{scene:a,camera:r,update:(T,x,I)=>{const y=T.userData.portalSize;n.portalHalfW.value=y?y.x/2:1,n.portalHalfH.value=y?y.y/2:1.5,T.getWorldPosition(n.portalPos.value),T.getWorldQuaternion(b),n.portalNormal.value.copy(l).applyQuaternion(b),n.portalRight.value.copy(v).applyQuaternion(b),n.portalUp.value.copy(E).applyQuaternion(b),x.getWorldPosition(n.hostCameraPos.value),d.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),n.hostInverseViewProjection.value.copy(d).invert(),n.hostViewMatrix.value.copy(x.matrixWorldInverse),n.hostProjectionMatrix.value.copy(x.projectionMatrix),n.destinationBackground.value.set(I.r,I.g,I.b)}}},Wa=(e,n)=>{e.traverse(t=>{const i=t;if(!i.isMesh||!i.material)return;const a=Array.isArray(i.material)?i.material:[i.material];for(const r of a)n(r)})},Iu=(e,n=Jt)=>{Wa(e,t=>{t.stencilWrite=!0,t.stencilFunc=Ms,t.stencilRef=n,t.stencilFail=Gt,t.stencilZFail=Gt,t.stencilZPass=Gt,t.stencilWriteMask=0})},Nu=e=>{Wa(e,n=>{n.stencilWrite=!1})};new de;const ii=new pn,Mn=new de,Tn=new de,xn=new de,Ou=(e,n)=>n||(e.background instanceof We?e.background:new We(0,0,0)),Fu=e=>{const{scene:n,anchor:t}=e,i=e.portalNormal??new de(0,0,1),a=e.stencilRef??Jt;return{scene:n,anchor:t,getAnchor:()=>{t.getWorldPosition(Mn),t.getWorldQuaternion(ii),Tn.copy(i).applyQuaternion(ii).normalize(),xn.set(0,1,0).applyQuaternion(ii).normalize();const l=t.userData.portalSize;return{position:[Mn.x,Mn.y,Mn.z],normal:[Tn.x,Tn.y,Tn.z],up:[xn.x,xn.y,xn.z],halfWidth:l?l.x/2:void 0,halfHeight:l?l.y/2:void 0}},getBackground:()=>{const l=Ou(n,e.background);return{r:l.r,g:l.g,b:l.b}},tick:e.tick,renderAsSource(l,v){l.render(n,v)},renderAsDestination(l,v){const E=n.background;n.background=null,Iu(n,a),l.render(n,v),Nu(n),n.background=E}}},An=36160,Rn=36008,ri=36009,ia=36161,ra=34963,Bu=36386,aa=33984,Hu=new Set(["deleteBuffer","deleteFramebuffer","deleteProgram","deleteQuery","deleteRenderbuffer","deleteSampler","deleteShader","deleteSync","deleteTexture","deleteTransformFeedback","deleteVertexArray"]),Gu=e=>({__netgl_handle:e}),vt=e=>e!=null&&typeof e=="object"&&!Array.isArray(e)&&"__netgl_handle"in e?e.__netgl_handle:null,Vu=()=>{let e=null,n=null,t=null,i=null,a=null,r=aa;const d=new Map,l=new Map,v=new Map,E=new Map,b=new Map,S=new Map,T=o=>o===Rn?n:e,x=(o,M,m)=>{const _=T(o);if(_===null)return;let D=S.get(_);D||(D=new Map,S.set(_,D)),m?D.set(M,m):D.delete(M)},I=(o,M,m)=>{m===null?o.delete(M):o.set(M,m)},y=(o,M)=>{const m=e===n?[[An,e]]:[[ri,e],[Rn,n]];for(const[_,D]of m){const A=D===null?void 0:S.get(D);if(A)for(const[L,F]of A)F.id===o&&(F.kind==="texture2D"?M.push({name:"framebufferTexture2D",args:[_,L,F.textarget,null,0]}):F.kind==="layer"?M.push({name:"framebufferTextureLayer",args:[_,L,null,0,0]}):M.push({name:"framebufferRenderbuffer",args:[_,L,ia,null]}),A.delete(L))}},f=(o,M)=>{const m=[];switch(o){case"deleteFramebuffer":e===M&&n===M?m.push({name:"bindFramebuffer",args:[An,null]}):e===M?m.push({name:"bindFramebuffer",args:[ri,null]}):n===M&&m.push({name:"bindFramebuffer",args:[Rn,null]}),e===M&&(e=null),n===M&&(n=null),S.delete(M);break;case"deleteRenderbuffer":y(M,m),t===M&&(m.push({name:"bindRenderbuffer",args:[ia,null]}),t=null);break;case"deleteTexture":{y(M,m);let _=r;for(const[D,A]of E)for(const[L,F]of A)F===M&&(D!==_&&(m.push({name:"activeTexture",args:[D]}),_=D),m.push({name:"bindTexture",args:[L,null]}),A.delete(L));_!==r&&m.push({name:"activeTexture",args:[r]});break}case"deleteSampler":for(const[_,D]of b)D===M&&(m.push({name:"bindSampler",args:[_,null]}),b.delete(_));break;case"deleteBuffer":{const _=new Set;for(const[D,A]of v)A.id===M&&(m.push({name:"bindBufferBase",args:[A.target,A.index,null]}),_.add(A.target),v.delete(D));for(const D of _){const A=d.get(D);A!==void 0&&A!==M?m.push({name:"bindBuffer",args:[D,Gu(A)]}):d.delete(D)}for(const[D,A]of d)A===M&&(m.push({name:"bindBuffer",args:[D,null]}),d.delete(D));l.get(i??0)===M&&(m.push({name:"bindBuffer",args:[ra,null]}),l.delete(i??0));break}case"deleteVertexArray":i===M&&(m.push({name:"bindVertexArray",args:[null]}),i=null),l.delete(M);break;case"deleteTransformFeedback":a===M&&(m.push({name:"bindTransformFeedback",args:[Bu,null]}),a=null);break}return m};return{observe(o){const M=o.args;switch(o.name){case"bindFramebuffer":{const m=M[0],_=vt(M[1]);return(m===An||m===ri)&&(e=_),(m===An||m===Rn)&&(n=_),null}case"bindRenderbuffer":return t=vt(M[1]),null;case"bindVertexArray":return i=vt(M[0]),null;case"bindTransformFeedback":return a=vt(M[1]),null;case"bindBuffer":{const m=M[0];return m===ra?I(l,i??0,vt(M[1])):I(d,m,vt(M[1])),null}case"bindBufferBase":case"bindBufferRange":{const m=M[0],_=M[1],D=vt(M[2]);return I(d,m,D),D===null?v.delete(`${m}:${_}`):v.set(`${m}:${_}`,{target:m,index:_,id:D}),null}case"activeTexture":return r=M[0],null;case"bindTexture":{let m=E.get(r);return m||(m=new Map,E.set(r,m)),I(m,M[0],vt(M[1])),null}case"bindSampler":return I(b,M[0],vt(M[1])),null;case"framebufferTexture2D":{const m=vt(M[3]);return x(M[0],M[1],m===null?null:{kind:"texture2D",id:m,textarget:M[2]}),null}case"framebufferTextureLayer":{const m=vt(M[2]);return x(M[0],M[1],m===null?null:{kind:"layer",id:m}),null}case"framebufferRenderbuffer":{const m=vt(M[3]);return x(M[0],M[1],m===null?null:{kind:"renderbuffer",id:m}),null}default:if(!Hu.has(o.name))return null;{const m=vt(M[0]);return m===null?[]:f(o.name,m)}}},reset(){e=null,n=null,t=null,i=null,a=null,r=aa,d.clear(),l.clear(),v.clear(),E.clear(),b.clear()}}},ku=new Set(["bufferData","bufferSubData","texImage2D","texSubImage2D","texImage3D","texSubImage3D","compressedTexImage2D","compressedTexSubImage2D","compressedTexImage3D","compressedTexSubImage3D","texStorage2D","texStorage3D","renderbufferStorage","renderbufferStorageMultisample","generateMipmap","shaderSource","compileShader","attachShader","linkProgram"]),zu=new Set(["readPixels","getBufferSubData","fenceSync","clientWaitSync","waitSync"]),Wu=1e3,Xu=e=>{const n=e.reproject??null,t=n?.targets==="named",i=e.beforeFrame,a=Ts(e.gl,n?{...e.replay,reproject:!0}:e.replay),r=n?.frameView??(B=>typeof B.viewId=="number"?B.viewId:null),d=e.onError??(B=>console.error("[netgl-host] replay error:",B)),l=new Set,v=B=>{const K=B instanceof Error?B.message:String(B);l.has(K)||(l.add(K),d(B))};let E=null,b=[],S=null,T=null,x=!1;const I=Vu();let y=[],f=[],o=null,M=[],m=[];const _=new Set,D=e.wire??As,A=e.transport.outputOrigin,L=e.messageChannel!==!1&&typeof MessageChannel<"u"&&typeof A=="string"&&A!=="*"&&A!=="null";let F=1,h=0,u=0,P=0,H=0;const q=xs();let W=null,$="none",X=null,ie=null,V=0,me=0,Me=[],Le=!1,Oe=null,Ze=null;const je=B=>{if(Mr(B))return b.push(B),!0;if(Tr(B)){const K={at:0,viewId:r(B),end:B};let be=b,ee=[K];if(b=[],o&&(K.at=o.calls.length,o.calls.push(...be),o.marks.push(K),be=o.calls,ee=o.marks,o=null),B.continues===!0)o={calls:be,marks:ee};else{const Ae=S?S.length:0;for(const Ge of ee)Ge.at+=Ae;S?S.push(...be):S=be,f.push(...ee)}for(const Ae of _)Ae(B);return!0}return!1},ke=B=>{Ze&&clearTimeout(Ze),Ze=null;const K=Oe??[];Oe=null,Le=B&&W!==null;for(const[be,ee]of K)g(be,ee)},z=()=>{W&&(W.onmessage=null,W.close()),W=null,$="none",Me=[],Oe&&ke(!1),Le=!1},Z=B=>{const K=Math.min(D,typeof B.wire=="number"?B.wire:1),be=K>=2?{type:"netgl:ready-ack",wire:K}:{type:"netgl:ready-ack"};K>=2&&(F=K,typeof B.seq=="number"&&(be.seq=B.seq));const ee=typeof B.session=="string"?B.session:null;if(K>=2&&(B.port==="stream"||B.port==="all")&&L&&($==="none"||ee!==null&&ee!==X)){z();const Ge=new MessageChannel;W=Ge.port1,$="offered",X=ee,ie={seq:typeof B.seq=="number"?B.seq:0,windowItems:V,control:B.port==="all"},W.onmessage=Qe=>Fe(Qe.data),be.port=Ge.port2,e.transport.post(be,[Ge.port2]),ie.control&&(Oe=[],Ze=setTimeout(()=>ke(!1),Wu))}else e.transport.post(be);E||(E=B,e.onReady?.(E))},fe=B=>{if(je(B))return;if(xr(B)){P+=1;for(const be of B.batch)je(be);return}if(Ar(B)){P+=1,H+=B.buf.byteLength;for(const ee of B.bufs??[])H+=ee.byteLength;let be;try{be=q.unpack(B)}catch(ee){v(ee);return}for(const ee of be)je(ee);return}if(B.type==="netgl:ready"){Z(B);return}e.onControl?.(B)},we=B=>Mr(B)||Tr(B)?1:xr(B)?B.batch.length:Ar(B)?B.n:0,ve=()=>{if(Me.length===0||V<me)return;const B=Me;Me=[];for(const K of B)h+=1,u+=we(K),fe(K)},Fe=B=>{if(!(!B||typeof B!="object")){if(B.type==="netgl:port"&&$==="offered"&&ie){const K=B;$="open",me=ie.windowItems+Math.max(0,(K.after??0)-ie.seq),Oe&&ke(ie.control);return}if(Me.length>0||V<me){Me.push(B);return}h+=1,u+=we(B),fe(B)}};let ot=e.transport.onMessage(B=>{h+=1;const K=we(B);u+=K,V+=K,fe(B),K>0&&ve()});const g=(B,K)=>{if(Oe){Oe.push([B,K]);return}Le&&W?W.postMessage(B,K??[]):e.transport.post(B,K)},Xe=B=>{try{a(B)}catch(K){v(K)}},ye=(B,K,be)=>{if(a.invalidate(),I.reset(),!be){const Ae=y;y=[];for(const Ge of Ae)Xe(Ge)}let ee=0;for(let Ae=0;Ae<B.length;Ae+=1){for(;(n||i)&&ee<K.length&&K[ee].at<=Ae;)n&&(a.setReprojection(n.correction(K[ee].viewId,K[ee].end)),t&&a.setScreenTargets(K[ee].end.screenTargets??null),n.viewport&&a.setViewportRemap(n.viewport(K[ee].viewId)),n.pixelScale&&a.setPixelScale(n.pixelScale(K[ee].viewId))),i?.(K[ee].end),ee+=1;const Ge=B[Ae];if(be&&(Ge.returnId!==void 0||ku.has(Ge.name)))continue;const Qe=I.observe(Ge);if(Qe){for(const p of Qe)Xe(p);be||y.push(Ge);continue}Xe(Ge)}if(i)for(;ee<K.length;ee+=1)i(K[ee].end);n&&(a.setReprojection(null),a.setViewportRemap(null),a.setPixelScale(null),a.setScreenTargets(null))};return{get ready(){return E},get hasFrame(){return T!==null||S!==null},get canRerun(){return T!==null&&x},get pendingDeletes(){return y.length},replay:a,post:g,wire:{get version(){return F},get port(){return $},get controlOnPort(){return Le},get messages(){return h},get items(){return u},get batches(){return P},get bytes(){return H}},onFrame(B){return _.add(B),()=>{_.delete(B)}},get drainedViews(){return m},drain(){if(S){const B=S,K=f;return S=null,f=[],T=B,M=K,x=!B.some(be=>zu.has(be.name)),m=K.map(be=>be.viewId),ye(B,K,!1),!0}return T&&x?(m=M.map(B=>B.viewId),ye(T,M,!0),!0):!1},stop(){ot?.(),ot=null,z(),_.clear()}}},Yu=1e3,Xa=e=>(n,t,i,a)=>{const r=e(),d=r.guestSize;if(!d)return null;const l=r.canvasSize(),v=l.width/d.width,E=l.height/d.height;return[Math.round(n*v),Math.round(t*E),Math.round(i*v),Math.round(a*E)]},Ya=e=>{const n=new mu({antialias:!1,stencil:!0,depth:!0});n.outputColorSpace=_a,n.setPixelRatio(window.devicePixelRatio),n.setSize(window.innerWidth,window.innerHeight),n.autoClear=!1,e.mount.appendChild(n.domElement);const t=Rs({output:e.iframe.contentWindow,inputFilter:e.iframe.contentWindow});let i=0,a=0,r=0;const d=new Set;let l=null;const v=()=>l,E=Xu({gl:n.getContext(),transport:t,replay:e.replay(v),onControl:b=>{const S=b;if(S.type==="cesium:rendered"){const T=b;a=T.seq,l.guestSize={width:T.width,height:T.height}}else if(S.type==="cesium:error"){const T=b.message;d.has(T)||(d.add(T),console.error("[cesium guest]",T),e.onStatus(`Cesium error: ${T.split(`
`)[0]}`))}},onError:b=>{console.error("[netgl host] replay error:",b),e.onStatus(`Replay error: ${b instanceof Error?b.message:String(b)}`)}});return l={renderer:n,receiver:E,guestSize:null,canvasSize:()=>{const b=n.getDrawingBufferSize(new Ke);return{width:b.x,height:b.y}},tick(b,S){const T=performance.now();if(a<i&&T-r<Yu)return null;i+=1,r=T;const x={type:"cesium:tick",seq:i,time:b,view:S};return t.post(x),i},lag:()=>i-a},l},Ku=4e6,qu=-60,$u=20,ai=16e6,Zu=e=>{const n=Ya({...e,replay:A=>({remapScreenViewport:Xa(A),screen:{stencil:{ref:Jt},clear:"depth-only"}})}),{renderer:t,receiver:i}=n,a=new $t(70,window.innerWidth/window.innerHeight,.02,200);a.position.set(0,1.6,5.5);const r=new In;r.background=new We("#101826"),r.add(new bs(12176639,2241348,1));const d=new Ia(16777215,.65);d.position.set(3,6,2),r.add(d);const l=new ut(new hn(18,18),new Nn({color:"#1b2a3f",roughness:.95,metalness:.03}));l.rotation.x=-Math.PI/2,r.add(l);const v=new Ci(.9,.9,.9),E=new Nn({color:"#5da9ff",roughness:.35});for(let A=0;A<14;A+=1){const L=new ut(v,E);L.position.set(Math.sin(A*.5)*4,.45,-3-A*.65),r.add(L)}const b=Du(new Ke(2.6,3.2));b.position.set(0,1.6,-3.5),r.add(b);const S=Fu({scene:r,anchor:b}),T=Uu(),x=new We("#000000"),I=ju(),y=Au(a,t.domElement);window.addEventListener("resize",()=>{t.setSize(window.innerWidth,window.innerHeight),a.aspect=window.innerWidth/window.innerHeight,a.updateProjectionMatrix()});const f=new de,o=new de,M=new de,m=()=>{a.updateMatrixWorld(),a.getWorldPosition(f),a.getWorldDirection(o),M.set(0,1,0).applyQuaternion(a.quaternion);const A=Pu({position:[f.x,f.y,f.z],forward:[o.x,o.y,o.z],up:[M.x,M.y,M.z]},{source:S.getAnchor(),target:I,scale:Ku});return{position:A.position,direction:A.forward,up:A.up,fovy:Dt.degToRad(a.fov)}},_=new Na;n.tick(0,m());const D=()=>{t.resetState(),t.setRenderTarget(null),t.clear(!0,!0,!0),t.render(r,a),i.ready&&(T.update(b,a,x),t.render(T.scene,T.camera),t.clearDepth(),i.drain(),t.resetState()),y.update(_.getDelta()),n.tick(_.elapsedTime,m()),requestAnimationFrame(D)};D()},ju=()=>{const e=Dt.degToRad(qu),n=Dt.degToRad($u),t=new de(Math.cos(n)*Math.cos(e),Math.cos(n)*Math.sin(e),Math.sin(n)),i=new de(0,0,1).addScaledVector(t,-t.z).normalize();return{position:[t.x*ai,t.y*ai,t.z*ai],normal:[-t.x,-t.y,-t.z],up:[i.x,i.y,i.z]}},oa={type:"change"},Li={type:"start"},Ka={type:"end"},bn=new Cs,sa=new bi,Qu=Math.cos(70*Dt.DEG2RAD),st=new de,ht=2*Math.PI,qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},oi=1e-6;class Ju extends ws{constructor(n,t=null){super(n,t),this.state=qe.NONE,this.target=new de,this.cursor=new de,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zt.ROTATE,MIDDLE:Zt.DOLLY,RIGHT:Zt.PAN},this.touches={ONE:Kt.ROTATE,TWO:Kt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new de,this._lastQuaternion=new pn,this._lastTargetPosition=new de,this._quat=new pn().setFromUnitVectors(n.up,new de(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rr,this._sphericalDelta=new Rr,this._scale=1,this._panOffset=new de,this._rotateStart=new Ke,this._rotateEnd=new Ke,this._rotateDelta=new Ke,this._panStart=new Ke,this._panEnd=new Ke,this._panDelta=new Ke,this._dollyStart=new Ke,this._dollyEnd=new Ke,this._dollyDelta=new Ke,this._dollyDirection=new de,this._mouse=new Ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=tp.bind(this),this._onPointerDown=ep.bind(this),this._onPointerUp=np.bind(this),this._onContextMenu=cp.bind(this),this._onMouseWheel=ap.bind(this),this._onKeyDown=op.bind(this),this._onTouchStart=sp.bind(this),this._onTouchMove=lp.bind(this),this._onMouseDown=ip.bind(this),this._onMouseMove=rp.bind(this),this._interceptControlDown=dp.bind(this),this._interceptControlUp=fp.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(n){super.connect(n),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(oa),this.update(),this.state=qe.NONE}update(n=null){const t=this.object.position;st.copy(t).sub(this.target),st.applyQuaternion(this._quat),this._spherical.setFromVector3(st),this.autoRotate&&this.state===qe.NONE&&this._rotateLeft(this._getAutoRotationAngle(n)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(i)&&isFinite(a)&&(i<-Math.PI?i+=ht:i>Math.PI&&(i-=ht),a<-Math.PI?a+=ht:a>Math.PI&&(a-=ht),i<=a?this._spherical.theta=Math.max(i,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+a)/2?Math.max(i,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const d=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=d!=this._spherical.radius}if(st.setFromSpherical(this._spherical),st.applyQuaternion(this._quatInverse),t.copy(this.target).add(st),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let d=null;if(this.object.isPerspectiveCamera){const l=st.length();d=this._clampDistance(l*this._scale);const v=l-d;this.object.position.addScaledVector(this._dollyDirection,v),this.object.updateMatrixWorld(),r=!!v}else if(this.object.isOrthographicCamera){const l=new de(this._mouse.x,this._mouse.y,0);l.unproject(this.object);const v=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=v!==this.object.zoom;const E=new de(this._mouse.x,this._mouse.y,0);E.unproject(this.object),this.object.position.sub(E).add(l),this.object.updateMatrixWorld(),d=st.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;d!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(d).add(this.object.position):(bn.origin.copy(this.object.position),bn.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bn.direction))<Qu?this.object.lookAt(this.target):(sa.setFromNormalAndCoplanarPoint(this.object.up,this.target),bn.intersectPlane(sa,this.target))))}else if(this.object.isOrthographicCamera){const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),d!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>oi||8*(1-this._lastQuaternion.dot(this.object.quaternion))>oi||this._lastTargetPosition.distanceToSquared(this.target)>oi?(this.dispatchEvent(oa),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(n){return n!==null?ht/60*this.autoRotateSpeed*n:ht/60/60*this.autoRotateSpeed}_getZoomScale(n){const t=Math.abs(n*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,t){st.setFromMatrixColumn(t,0),st.multiplyScalar(-n),this._panOffset.add(st)}_panUp(n,t){this.screenSpacePanning===!0?st.setFromMatrixColumn(t,1):(st.setFromMatrixColumn(t,0),st.crossVectors(this.object.up,st)),st.multiplyScalar(n),this._panOffset.add(st)}_pan(n,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;st.copy(a).sub(this.target);let r=st.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(n,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),a=n-i.left,r=t-i.top,d=i.width,l=i.height;this._mouse.x=a/d*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientX),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ht*this._rotateDelta.x/t.clientHeight),this._rotateUp(ht*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0?this._dollyIn(this._getZoomScale(n.deltaY)):n.deltaY>0&&this._dollyOut(this._getZoomScale(n.deltaY)),this.update()}_handleKeyDown(n){let t=!1;switch(n.code){case this.keys.UP:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(-ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(-ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(n.preventDefault(),this.update())}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),a=.5*(n.pageY+t.y);this._rotateStart.set(i,a)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),a=.5*(n.pageY+t.y);this._panStart.set(i,a)}}_handleTouchStartDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,a=n.pageY-t.y,r=Math.sqrt(i*i+a*a);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enablePan&&this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enableRotate&&this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{const i=this._getSecondPointerPosition(n),a=.5*(n.pageX+i.x),r=.5*(n.pageY+i.y);this._rotateEnd.set(a,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ht*this._rotateDelta.x/t.clientHeight),this._rotateUp(ht*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),a=.5*(n.pageY+t.y);this._panEnd.set(i,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,a=n.pageY-t.y,r=Math.sqrt(i*i+a*a);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const d=(n.pageX+t.x)*.5,l=(n.pageY+t.y)*.5;this._updateZoomParameters(d,l)}_handleTouchMoveDollyPan(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enablePan&&this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enableRotate&&this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(n){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId)return!0;return!1}_trackPointer(n){let t=this._pointerPositions[n.pointerId];t===void 0&&(t=new Ke,this._pointerPositions[n.pointerId]=t),t.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){const t=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(n){const t=n.deltaMode,i={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return n.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function ep(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function tp(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function np(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ka),this.state=qe.NONE;break;case 1:const n=this._pointers[0],t=this._pointerPositions[n];this._onTouchStart({pointerId:n,pageX:t.x,pageY:t.y});break}}function ip(e){let n;switch(e.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case Zt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=qe.DOLLY;break;case Zt.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=qe.ROTATE}break;case Zt.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=qe.PAN}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(Li)}function rp(e){switch(this.state){case qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function ap(e){this.enabled===!1||this.enableZoom===!1||this.state!==qe.NONE||(e.preventDefault(),this.dispatchEvent(Li),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Ka))}function op(e){this.enabled!==!1&&this._handleKeyDown(e)}function sp(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Kt.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=qe.TOUCH_ROTATE;break;case Kt.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=qe.TOUCH_PAN;break;default:this.state=qe.NONE}break;case 2:switch(this.touches.TWO){case Kt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=qe.TOUCH_DOLLY_PAN;break;case Kt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=qe.TOUCH_DOLLY_ROTATE;break;default:this.state=qe.NONE}break;default:this.state=qe.NONE}this.state!==qe.NONE&&this.dispatchEvent(Li)}function lp(e){switch(this._trackPointer(e),this.state){case qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=qe.NONE}}function cp(e){this.enabled!==!1&&e.preventDefault()}function dp(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fp(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const yi=1e6,Wt=6378137/yi,la=6356752314245e-6/yi,si=1.025,up=.05,pp=e=>{const n=Ya({...e,replay:F=>({remapScreenViewport:Xa(F),screen:{stencil:{ref:Jt},blend:"premultiplied-over",clear:"depth-only"}})}),{renderer:t,receiver:i}=n,a=new $t(40,window.innerWidth/window.innerHeight,.01,2e4);a.position.set(6,2.5,26);const r=new In;r.background=new We("#000000");const d=new de(1,.25,.6).normalize(),l=new Ia(16777215,2.2);l.position.copy(d).multiplyScalar(100),r.add(l),r.add(new Ps(2241348,.25)),r.add(mp());const v=new $n;v.rotation.z=Dt.degToRad(23.4),r.add(v);const E=new $n;v.add(E);const b=new br(1,128,96),S=new ut(b,new Nn({color:"#1d4f91",roughness:.8}));S.scale.set(Wt,la,Wt),E.add(S);const T=new In,x=new ut(b,new Pi({side:xt,colorWrite:!1,depthWrite:!1,depthTest:!0,stencilWrite:!0,stencilRef:Jt,stencilFunc:Ua,stencilZPass:ya,stencilFail:Gt,stencilZFail:Gt}));T.add(x);const I=new $n;I.rotation.x=Dt.degToRad(-8),r.add(I);const y=new ut(new br(1.737,64,48),new Nn({color:"#b8b4ac",roughness:.95}));I.add(y);const f=new Ju(a,t.domElement);f.enableDamping=!0,f.minDistance=Wt*1.02,f.maxDistance=400,f.zoomSpeed=.6,f.rotateSpeed=.5;const o=()=>{const F=a.position.length()-Wt;f.rotateSpeed=Dt.clamp(F/20,.02,.5)};window.addEventListener("resize",()=>{t.setSize(window.innerWidth,window.innerHeight),a.aspect=window.innerWidth/window.innerHeight,a.updateProjectionMatrix()});const M=new Na;let m=e.startTime??0;const _=()=>{E.rotation.y=m*up;const F=m*.12;y.position.set(Math.cos(F)*16,0,Math.sin(F)*16),r.updateMatrixWorld(),x.matrixAutoUpdate=!1,x.matrix.copy(E.matrixWorld).multiply(new Mt().makeScale(Wt*si,la*si,Wt*si)),x.matrixWorldNeedsUpdate=!0};let D=0;const A=()=>(a.updateMatrixWorld(),n.tick(m,hp(a,E)));_(),A();const L=()=>{const F=i.hasFrame;S.visible=!F,t.resetState(),t.setRenderTarget(null),t.clear(!0,!0,!0),t.render(r,a),F&&(t.render(T,a),t.clearDepth(),i.drain(),t.resetState());const h=Math.min(M.getDelta(),.1);e.paused||(m+=h),o(),f.update(h),_(),A()===null?D+=1:D=0,e.onLag(D),requestAnimationFrame(L)};L()},li=new Mt,ca=new de,da=new de,fa=new de,ci=new He,di=(e,n)=>[e.x*n,-e.z*n,e.y*n],hp=(e,n)=>(li.copy(n.matrixWorld).invert(),ci.setFromMatrix4(li),ca.setFromMatrixPosition(e.matrixWorld).applyMatrix4(li),e.getWorldDirection(da).applyMatrix3(ci).normalize(),fa.set(0,1,0).applyQuaternion(e.quaternion).applyMatrix3(ci).normalize(),{position:di(ca,yi),direction:di(da,1),up:di(fa,1),fovy:Dt.degToRad(e.fov)}),mp=()=>{const n=new Float32Array(12e3),t=new de;let i=7;const a=()=>(i=i*16807%2147483647,i/2147483647);for(let d=0;d<4e3;d+=1)t.set(a()*2-1,a()*2-1,a()*2-1).normalize().multiplyScalar(5e3),n.set([t.x,t.y,t.z],d*3);const r=new wi;return r.setAttribute("position",new ln(n,3)),new Ds(r,new Ls({color:16777215,size:1.6,sizeAttenuation:!1}))};xu("netgl-cesium");const Gn=ys(location.search),xi=new URLSearchParams(location.search),ua=document.querySelector("#app"),Ai=document.querySelector("#guest"),pa=document.querySelector("#status"),_p=document.querySelector("#lag"),qa=new URLSearchParams({mode:Gn}),ha=xi.get("imagery");ha&&qa.set("imagery",ha);Ai.src=`cesium.html?${qa}`;document.querySelectorAll("a[data-mode]").forEach(e=>{const n=new URLSearchParams(location.search);n.set("mode",e.dataset.mode),e.href=`?${n}`,e.dataset.mode===Gn&&e.classList.add("current")});document.querySelector(`[data-help="${Gn}"]`).hidden=!1;const ma=e=>{pa.textContent=e,pa.hidden=!1};Gn==="earth"?pp({iframe:Ai,mount:ua,onStatus:ma,startTime:Number(xi.get("time")??0),paused:xi.has("pause"),onLag:e=>{_p.textContent=String(Math.max(0,e))}}):Zu({iframe:Ai,mount:ua,onStatus:ma});
