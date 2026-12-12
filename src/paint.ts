import * as T from "three";

// Project markings on the actual curved surface, with no floating decal planes.
function atlas() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256 * 12;
  const c = canvas.getContext("2d")!;
  for (let i = 0; i < 24; i++) {
    c.save();
    c.translate(i < 12 ? 0 : 512, 256 * (i % 12));
    const cream = "#efe6cc";
    c.fillStyle = cream;
    c.font = "900 132px Arial";
    c.lineWidth = 8;
    c.strokeStyle = cream;
    if (i === 2 || i === 3) {
      c.strokeText(i === 2 ? "131" : "419", 208, 176);
      c.fillStyle = "#862f21";
    }
    c.fillText(
      [
        "217",
        "555",
        "131",
        "419",
        "34",
        "26",
        "17",
        "03",
        "35",
        "B1",
        "45",
        "78",
        "06",
        "03",
        "53",
        "32",
        "212",
        "45",
        "55",
        "91",
        "75",
        "168",
        "K",
        "65",
      ][i],
      208,
      176,
    );
    c.translate(109, 128);
    if (i < 2 || i === 4 || i === 5 || [12, 13, 15].includes(i)) {
      c.fillStyle = i < 2 || i === 12 || i === 13 ? "#ad3520" : cream;
      c.beginPath();
      for (let j = 0; j < 10; j++) {
        const a = (j * Math.PI) / 5,
          r = j % 2 ? 39 : 94;
        c.lineTo(Math.sin(a) * r, -Math.cos(a) * r);
      }
      c.fill();
    } else if (i === 14) {
      c.fillRect(-76, -76, 152, 152);
      c.fillStyle = "#ad3520";
      c.fillRect(-76, -76, 76, 76);
      c.fillRect(0, 0, 76, 76);
    } else if (i < 4 || i >= 16) {
      for (const d of [32, 18]) {
        c.fillStyle = d === 32 ? cream : "#212220";
        c.fillRect(-d, -81, 2 * d, 162);
        c.fillRect(-81, -d, 162, 2 * d);
      }
    } else if (i >= 10) {
      c.strokeStyle = "#d8bd75";
      c.lineWidth = 14;
      c.strokeRect(-67, -67, 134, 134);
    } else {
      const colors = i < 8 ? [cream, "#ac341e"] : ["#ad3926", cream, "#334d78"];
      colors.forEach((color, j) => {
        c.fillStyle = color;
        c.beginPath();
        c.arc(0, 0, 80 - j * 26, 0, 7);
        c.fill();
      });
    }
    c.restore();
  }
  const t = new T.CanvasTexture(canvas);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}

export function paint(steel: T.MeshStandardMaterial, metal: T.Texture) {
  const marks = atlas();
  steel.onBeforeCompile = (s) => {
    s.uniforms.grain = { value: metal };
    s.uniforms.badges = { value: marks };
    // Whole repeat offsets in UV.x encode the livery and marking mask.
    s.vertexShader =
      "varying vec4 vPaint;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
     vPaint=vec4(position,floor(uv.x/16.0+0.5));`,
      );
    s.fragmentShader =
      "uniform sampler2D grain; uniform sampler2D badges; varying vec4 vPaint;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
    vec3 p=vPaint.xyz;
    float tag=floor(vPaint.w+.5), model=mod(tag-1.,12.);
    vec3 wear=texture2D(grain,vNormalMapUv).rgb;
    vec3 pigment=diffuseColor.rgb;
    if(tag>0.5){
      bool second=tag>24.5;
      float localTag=second?tag-24.:tag;
      if(second?(model==2. || model==4. || model==5. || model==8. || model>=9.):(model==3. || (model>=6. && model<=9.))){
        float wave=sin(p.z*3.5+p.y*2.+p.x*2.+sin(p.y*4.+p.z*2.))
          +.69*cos(p.x*3.8-p.y*4.+p.z*1.2)+.32*sin(p.z*7.-p.y*5.+p.x*4.)+(wear.g-.5)*.8;
        pigment*=mix(vec3(1.),vec3(.34,.61,.39),smoothstep(.14,.26,wave));
        pigment*=mix(vec3(1.),vec3(.58,.32,.22),smoothstep(.58,.7,-wave));
        if(!second && model==6.)pigment*=mix(vec3(1.),vec3(1.98,1.61,.27),1.-smoothstep(.07,.12,abs(p.z+.31+p.y*.34+.07*sin(p.x*5.))));
      }
      if(localTag>12.5){
        vec2 q=vec2(.5-p.z*sign(p.x)*.89,(p.y-.51)*1.87+.5);
        if(abs(p.x)>.61 && min(q.x,q.y)>.0 && max(q.x,q.y)<1.){
          vec4 stamp=texture2D(badges,vec2(q.x*.5+(second?.5:.0),(11.-model+q.y)/12.));
          pigment=mix(pigment,stamp.rgb,.84*stamp.a*smoothstep(.16,.39,wear.g));
        }
      }
    }
    float ox=smoothstep(.065,.28,wear.r-wear.g);
    pigment*=.46+wear.g*.76;
    pigment=mix(pigment,vec3(.114,.057,.026),.45*ox);
    if(mod(tag-1.,24.)<12. || tag==0.){
      float dust=(1.-smoothstep(.02,1.12,p.y+.32*(wear.g-.5)))*.37;
      pigment=mix(pigment,vec3(.137,.092,.055)*(.3+wear.g),dust);
    }
    diffuseColor.rgb=pigment;`,
      );
  };
}
