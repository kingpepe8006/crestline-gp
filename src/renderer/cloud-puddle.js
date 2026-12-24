// Cloud shadow and puddle shader hook
function _hookCloudPuddle(mat, uTime, uStr, uWet, key, doPuddle) {
  mat.customProgramCacheKey = () => key;
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uCloudTime = uTime;
    sh.uniforms.uCloudStr = uStr;
    sh.uniforms.uWetness = uWet;
    sh.vertexShader =
      "varying vec2 vCloudWp;\n" +
      sh.vertexShader.replace(
        "#include <project_vertex>",
        "#include <project_vertex>\nvCloudWp=(modelMatrix*vec4(transformed,1.0)).xz;",
      );
    sh.fragmentShader =
      "uniform float uCloudTime;\nuniform float uCloudStr;\nuniform float uWetness;\nvarying vec2 vCloudWp;\n" +
      sh.fragmentShader;
    if (doPuddle) {
      sh.fragmentShader = sh.fragmentShader.replace(
        "#include <roughnessmap_fragment>",
        "#include <roughnessmap_fragment>\nif(uWetness>0.01){float _pn=sin(vCloudWp.x*0.085)*cos(vCloudWp.y*0.085)+0.5*sin(vCloudWp.x*0.19-vCloudWp.y*0.16);float _pud=smoothstep(0.18,0.72,_pn);roughnessFactor=mix(roughnessFactor,0.04,_pud*uWetness*0.85);}",
      );
    }
    sh.fragmentShader = sh.fragmentShader.replace(
      "#include <opaque_fragment>",
      "vec2 _cp=vCloudWp*0.0055+vec2(uCloudTime*0.028,uCloudTime*0.015);float _cn=0.5+0.3*sin(_cp.x)*cos(_cp.y)+0.2*sin(_cp.x*1.9-_cp.y*1.4);outgoingLight*=mix(1.0,0.83+0.19*smoothstep(0.25,0.82,_cn),uCloudStr);" +
        (doPuddle
          ? "float _gr=sin(vCloudWp.x*3.7)*cos(vCloudWp.y*3.7)*0.032;outgoingLight*=(1.0+_gr);"
          : "") +
        "vec3 _shT=vec3(0.95,0.98,1.04),_hiT=vec3(1.03,1.01,0.97);outgoingLight*=mix(_shT,_hiT,smoothstep(0.08,0.65,dot(outgoingLight,vec3(0.299,0.587,0.114))));\n#include <opaque_fragment>",
    );
  };
}
