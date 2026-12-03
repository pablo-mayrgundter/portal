// The three.js-free entry point: `@pablo-mayrgundter/portal-netgl/core`.
// Everything here runs without three installed (three is an optional peer
// dependency): the recorder and replay, guest context, links and receiver,
// transports, the Cesium shim, the deck.gl / luma.gl host adapter, and the
// three.js overlay guest (which takes your three's classes as arguments).
// The main entry adds the helpers that import three itself.

export { makeNetGLProxy, type NetGLProxyConfig } from './proxy.js'
export {
  makeNetGLRecorder,
  makeNetGLRecorderSession,
  trimSource,
  unpackExtent,
  DEFAULT_UNPACK,
  type NetGLRecorderPost,
  type NetGLUnpackState,
  type NetGLRecorderSession,
  type NetGLRecorderSessionOptions
} from './recorder.js'
export { makeNetGLReplay, type NetGLReplay, type NetGLReplayConfig, type NetGLReprojectStats, type NetGLViewportRemap } from './replay.js'
export {
  reprojectVertexShader,
  reprojection,
  mat4Invert,
  NETGL_REPROJECT_UNIFORM,
  NETGL_REPROJECT_MAIN
} from './reproject.js'
export type { NetGLScreenPolicy } from './screen-policy.js'
export {
  captureCheckpoint,
  makeBindingTracker,
  makeScalarStateTracker,
  type BindingTracker,
  type ScalarStateTracker
} from './checkpoint.js'
export {
  makeNetGLGuestContext,
  type NetGLGuestContext,
  type NetGLGuestContextConfig,
  type NetGLEndFrameOptions,
  type NetGLGuestWire,
  type NetGLReadyMessage,
  type NetGLReadyAckMessage
} from './guest-context.js'
export {
  makeNetGLImmediateLink,
  type NetGLImmediateLink,
  type NetGLImmediateLinkConfig
} from './immediate-link.js'
export {
  makeNetGLHostReceiver,
  type NetGLHostReceiver,
  type NetGLHostReceiverConfig,
  type NetGLReceiverReprojectConfig,
  type NetGLHostWire
} from './host-receiver.js'
export {
  makeNetGLCesiumGuest,
  cesiumFrameEnd,
  type NetGLCesiumGuest,
  type NetGLCesiumGuestConfig,
  type CesiumContextOptions,
  type CesiumSceneLike
} from './frameworks/cesium.js'
export type { NetGLTransport } from './renderer.js'
export type {
  NetGLCall,
  NetGLEncodedValue,
  NetGLFrameEnd,
  NetGLWireMessage,
  NetGLBatch,
  NetGLStreamItem,
  NetGLPortOpenMessage
} from './messages.js'
export { isNetGLCall, isNetGLFrameEnd, isNetGLBatch, NETGL_WIRE_VERSION } from './messages.js'
export {
  makeNetGLPacker,
  makeNetGLUnpacker,
  isNetGLPackedBatch,
  NETGL_PACK_INLINE_MAX,
  type NetGLPackedBatch,
  type NetGLPacker,
  type NetGLPackerOptions,
  type NetGLPackSink,
  type NetGLUnpacker
} from './packed.js'
export type {
  ColorRGB,
  Mat4,
  PortalAnchor,
  PortalPose,
  Vec3,
  Viewport
} from './portal-types.js'
export {
  windowTransport,
  iframeTransport,
  parentTransport,
  resolveParentOrigin,
  isSerializedOrigin,
  type WindowTransport,
  type WindowTransportOptions,
  type IframeTransportOptions,
  type ParentTransportOptions
} from './window-transport.js'
export {
  attachNetGLDeckLayer,
  globeLayerView,
  globeFrameOfViewport,
  withLumaState,
  type DeckLike,
  type DeckViewportLike,
  type LumaDeviceLike,
  type GlobeFrame,
  type GlobeLayerViewOptions,
  type NetGLDeckLayer,
  type NetGLDeckLayerConfig,
  type NetGLDeckLayerStats,
  type NetGLDeckReprojection,
  type DeckImmediateLayerConfig,
  type DeckReceiverLayerConfig
} from './frameworks/luma.js'
export {
  makeNetGLThreeOverlayGuest,
  type NetGLThreeOverlayGuest,
  type NetGLThreeOverlayGuestConfig
} from './frameworks/three-overlay.js'
export {
  isNetGLLayerViewMessage,
  isNetGLLayerInvalidateMessage,
  isNetGLLayerHelloMessage,
  isNetGLLayerAnchorsMessage,
  postLayerInvalidate,
  type NetGLAnchor,
  type NetGLLayerAnchorsMessage,
  type NetGLLayerAnchorsSubscribeMessage,
  type NetGLLayerHelloMessage,
  type NetGLLayerHelloAckMessage,
  type NetGLLayerHelloAnswer,
  type NetGLLayerInvalidateMessage,
  mat4Multiply,
  mat4InvertRigid,
  mat4TransformVec4,
  projectToPixels,
  sphereToEcef,
  type NetGLLayerView,
  type NetGLLayerViewMessage,
  type NetGLMat4
} from './layer-view.js'
