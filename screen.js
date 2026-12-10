(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __typeError = (msg) => {
    throw TypeError(msg);
  };
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  var __async = (__this, __arguments, generator) => {
    return new Promise((resolve, reject) => {
      var fulfilled = (value) => {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      };
      var rejected = (value) => {
        try {
          step(generator.throw(value));
        } catch (e) {
          reject(e);
        }
      };
      var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
      step((generator = generator.apply(__this, __arguments)).next());
    });
  };

  // node_modules/sdp/sdp.js
  var require_sdp = __commonJS({
    "node_modules/sdp/sdp.js"(exports, module) {
      "use strict";
      var SDPUtils2 = {};
      SDPUtils2.generateIdentifier = function() {
        return Math.random().toString(36).substring(2, 12);
      };
      SDPUtils2.localCName = SDPUtils2.generateIdentifier();
      SDPUtils2.splitLines = function(blob) {
        return blob.trim().split("\n").map((line2) => line2.trim());
      };
      SDPUtils2.splitSections = function(blob) {
        const parts = blob.split("\nm=");
        return parts.map((part, index) => (index > 0 ? "m=" + part : part).trim() + "\r\n");
      };
      SDPUtils2.getDescription = function(blob) {
        const sections = SDPUtils2.splitSections(blob);
        return sections && sections[0];
      };
      SDPUtils2.getMediaSections = function(blob) {
        const sections = SDPUtils2.splitSections(blob);
        sections.shift();
        return sections;
      };
      SDPUtils2.matchPrefix = function(blob, prefix) {
        return SDPUtils2.splitLines(blob).filter((line2) => line2.indexOf(prefix) === 0);
      };
      SDPUtils2.parseCandidate = function(line2) {
        let parts;
        if (line2.indexOf("a=candidate:") === 0) {
          parts = line2.substring(12).split(" ");
        } else {
          parts = line2.substring(10).split(" ");
        }
        const candidate = {
          foundation: parts[0],
          component: { 1: "rtp", 2: "rtcp" }[parts[1]] || parts[1],
          protocol: parts[2].toLowerCase(),
          priority: parseInt(parts[3], 10),
          ip: parts[4],
          address: parts[4],
          // address is an alias for ip.
          port: parseInt(parts[5], 10),
          // skip parts[6] == 'typ'
          type: parts[7]
        };
        for (let i = 8; i < parts.length; i += 2) {
          switch (parts[i]) {
            case "raddr":
              candidate.relatedAddress = parts[i + 1];
              break;
            case "rport":
              candidate.relatedPort = parseInt(parts[i + 1], 10);
              break;
            case "tcptype":
              candidate.tcpType = parts[i + 1];
              break;
            case "ufrag":
              candidate.ufrag = parts[i + 1];
              candidate.usernameFragment = parts[i + 1];
              break;
            default:
              if (candidate[parts[i]] === void 0) {
                candidate[parts[i]] = parts[i + 1];
              }
              break;
          }
        }
        return candidate;
      };
      SDPUtils2.writeCandidate = function(candidate) {
        const sdp2 = [];
        sdp2.push(candidate.foundation);
        const component = candidate.component;
        if (component === "rtp") {
          sdp2.push(1);
        } else if (component === "rtcp") {
          sdp2.push(2);
        } else {
          sdp2.push(component);
        }
        sdp2.push(candidate.protocol.toUpperCase());
        sdp2.push(candidate.priority);
        sdp2.push(candidate.address || candidate.ip);
        sdp2.push(candidate.port);
        const type = candidate.type;
        sdp2.push("typ");
        sdp2.push(type);
        if (type !== "host" && candidate.relatedAddress && candidate.relatedPort !== void 0) {
          sdp2.push("raddr");
          sdp2.push(candidate.relatedAddress);
          sdp2.push("rport");
          sdp2.push(candidate.relatedPort);
        }
        if (candidate.tcpType && candidate.protocol.toLowerCase() === "tcp") {
          sdp2.push("tcptype");
          sdp2.push(candidate.tcpType);
        }
        if (candidate.usernameFragment || candidate.ufrag) {
          sdp2.push("ufrag");
          sdp2.push(candidate.usernameFragment || candidate.ufrag);
        }
        return "candidate:" + sdp2.join(" ");
      };
      SDPUtils2.parseIceOptions = function(line2) {
        return line2.substring(14).split(" ");
      };
      SDPUtils2.parseRtpMap = function(line2) {
        let parts = line2.substring(9).split(" ");
        const parsed = {
          payloadType: parseInt(parts.shift(), 10)
          // was: id
        };
        parts = parts[0].split("/");
        parsed.name = parts[0];
        parsed.clockRate = parseInt(parts[1], 10);
        parsed.channels = parts.length === 3 ? parseInt(parts[2], 10) : 1;
        parsed.numChannels = parsed.channels;
        return parsed;
      };
      SDPUtils2.writeRtpMap = function(codec) {
        let pt = codec.payloadType;
        if (codec.preferredPayloadType !== void 0) {
          pt = codec.preferredPayloadType;
        }
        const channels = codec.channels || codec.numChannels || 1;
        return "a=rtpmap:" + pt + " " + codec.name + "/" + codec.clockRate + (channels !== 1 ? "/" + channels : "") + "\r\n";
      };
      SDPUtils2.parseExtmap = function(line2) {
        const parts = line2.substring(9).split(" ");
        return {
          id: parseInt(parts[0], 10),
          direction: parts[0].indexOf("/") > 0 ? parts[0].split("/")[1] : "sendrecv",
          uri: parts[1],
          attributes: parts.slice(2).join(" ")
        };
      };
      SDPUtils2.writeExtmap = function(headerExtension) {
        return "a=extmap:" + (headerExtension.id || headerExtension.preferredId) + (headerExtension.direction && headerExtension.direction !== "sendrecv" ? "/" + headerExtension.direction : "") + " " + headerExtension.uri + (headerExtension.attributes ? " " + headerExtension.attributes : "") + "\r\n";
      };
      SDPUtils2.parseFmtp = function(line2) {
        const parsed = {};
        const parts = line2.substring(line2.indexOf(" ") + 1).split(";");
        for (let j = 0; j < parts.length; j++) {
          const [key, ...rest] = parts[j].trim().split("=");
          parsed[key.trim()] = rest.length ? rest.join("=") : void 0;
        }
        return parsed;
      };
      SDPUtils2.writeFmtp = function(codec) {
        let line2 = "";
        let pt = codec.payloadType;
        if (codec.preferredPayloadType !== void 0) {
          pt = codec.preferredPayloadType;
        }
        if (codec.parameters && Object.keys(codec.parameters).length) {
          const params = [];
          Object.keys(codec.parameters).forEach((param) => {
            if (codec.parameters[param] !== void 0) {
              params.push(param + "=" + codec.parameters[param]);
            } else {
              params.push(param);
            }
          });
          line2 += "a=fmtp:" + pt + " " + params.join(";") + "\r\n";
        }
        return line2;
      };
      SDPUtils2.parseRtcpFb = function(line2) {
        const parts = line2.substring(line2.indexOf(" ") + 1).split(" ");
        return {
          type: parts.shift(),
          parameter: parts.join(" ")
        };
      };
      SDPUtils2.writeRtcpFb = function(codec) {
        let lines = "";
        let pt = codec.payloadType;
        if (codec.preferredPayloadType !== void 0) {
          pt = codec.preferredPayloadType;
        }
        if (codec.rtcpFeedback && codec.rtcpFeedback.length) {
          codec.rtcpFeedback.forEach((fb) => {
            lines += "a=rtcp-fb:" + pt + " " + fb.type + (fb.parameter && fb.parameter.length ? " " + fb.parameter : "") + "\r\n";
          });
        }
        return lines;
      };
      SDPUtils2.parseSsrcMedia = function(line2) {
        const sp = line2.indexOf(" ");
        const parts = {
          ssrc: parseInt(line2.substring(7, sp), 10)
        };
        const colon = line2.indexOf(":", sp);
        if (colon > -1) {
          parts.attribute = line2.substring(sp + 1, colon);
          parts.value = line2.substring(colon + 1);
        } else {
          parts.attribute = line2.substring(sp + 1);
        }
        return parts;
      };
      SDPUtils2.parseSsrcGroup = function(line2) {
        const parts = line2.substring(13).split(" ");
        return {
          semantics: parts.shift(),
          ssrcs: parts.map((ssrc) => parseInt(ssrc, 10))
        };
      };
      SDPUtils2.getMid = function(mediaSection) {
        const mid = SDPUtils2.matchPrefix(mediaSection, "a=mid:")[0];
        if (mid) {
          return mid.substring(6);
        }
      };
      SDPUtils2.parseFingerprint = function(line2) {
        const parts = line2.substring(14).split(" ");
        return {
          algorithm: parts[0].toLowerCase(),
          // algorithm is case-sensitive in Edge.
          value: parts[1].toUpperCase()
          // the definition is upper-case in RFC 4572.
        };
      };
      SDPUtils2.getDtlsParameters = function(mediaSection, sessionpart) {
        const lines = SDPUtils2.matchPrefix(
          mediaSection + sessionpart,
          "a=fingerprint:"
        );
        return {
          role: "auto",
          fingerprints: lines.map(SDPUtils2.parseFingerprint)
        };
      };
      SDPUtils2.writeDtlsParameters = function(params, setupType) {
        let sdp2 = "a=setup:" + setupType + "\r\n";
        params.fingerprints.forEach((fp) => {
          sdp2 += "a=fingerprint:" + fp.algorithm + " " + fp.value + "\r\n";
        });
        return sdp2;
      };
      SDPUtils2.parseCryptoLine = function(line2) {
        const parts = line2.substring(9).split(" ");
        return {
          tag: parseInt(parts[0], 10),
          cryptoSuite: parts[1],
          keyParams: parts[2],
          sessionParams: parts.slice(3)
        };
      };
      SDPUtils2.writeCryptoLine = function(parameters) {
        return "a=crypto:" + parameters.tag + " " + parameters.cryptoSuite + " " + (typeof parameters.keyParams === "object" ? SDPUtils2.writeCryptoKeyParams(parameters.keyParams) : parameters.keyParams) + (parameters.sessionParams ? " " + parameters.sessionParams.join(" ") : "") + "\r\n";
      };
      SDPUtils2.parseCryptoKeyParams = function(keyParams) {
        if (keyParams.indexOf("inline:") !== 0) {
          return null;
        }
        const parts = keyParams.substring(7).split("|");
        return {
          keyMethod: "inline",
          keySalt: parts[0],
          lifeTime: parts[1],
          mkiValue: parts[2] ? parts[2].split(":")[0] : void 0,
          mkiLength: parts[2] ? parts[2].split(":")[1] : void 0
        };
      };
      SDPUtils2.writeCryptoKeyParams = function(keyParams) {
        return keyParams.keyMethod + ":" + keyParams.keySalt + (keyParams.lifeTime ? "|" + keyParams.lifeTime : "") + (keyParams.mkiValue && keyParams.mkiLength ? "|" + keyParams.mkiValue + ":" + keyParams.mkiLength : "");
      };
      SDPUtils2.getCryptoParameters = function(mediaSection, sessionpart) {
        const lines = SDPUtils2.matchPrefix(
          mediaSection + sessionpart,
          "a=crypto:"
        );
        return lines.map(SDPUtils2.parseCryptoLine);
      };
      SDPUtils2.getIceParameters = function(mediaSection, sessionpart) {
        const ufrag = SDPUtils2.matchPrefix(
          mediaSection + sessionpart,
          "a=ice-ufrag:"
        )[0];
        const pwd = SDPUtils2.matchPrefix(
          mediaSection + sessionpart,
          "a=ice-pwd:"
        )[0];
        if (!(ufrag && pwd)) {
          return null;
        }
        return {
          usernameFragment: ufrag.substring(12),
          password: pwd.substring(10)
        };
      };
      SDPUtils2.writeIceParameters = function(params) {
        let sdp2 = "a=ice-ufrag:" + params.usernameFragment + "\r\na=ice-pwd:" + params.password + "\r\n";
        if (params.iceLite) {
          sdp2 += "a=ice-lite\r\n";
        }
        return sdp2;
      };
      SDPUtils2.parseRtpParameters = function(mediaSection) {
        const description = {
          codecs: [],
          headerExtensions: [],
          fecMechanisms: [],
          rtcp: []
        };
        const lines = SDPUtils2.splitLines(mediaSection);
        const mline = lines[0].split(" ");
        description.profile = mline[2];
        for (let i = 3; i < mline.length; i++) {
          const pt = mline[i];
          const rtpmapline = SDPUtils2.matchPrefix(
            mediaSection,
            "a=rtpmap:" + pt + " "
          )[0];
          if (rtpmapline) {
            const codec = SDPUtils2.parseRtpMap(rtpmapline);
            const fmtps = SDPUtils2.matchPrefix(
              mediaSection,
              "a=fmtp:" + pt + " "
            );
            codec.parameters = fmtps.length ? SDPUtils2.parseFmtp(fmtps[0]) : {};
            codec.rtcpFeedback = SDPUtils2.matchPrefix(
              mediaSection,
              "a=rtcp-fb:" + pt + " "
            ).map(SDPUtils2.parseRtcpFb);
            description.codecs.push(codec);
            switch (codec.name.toUpperCase()) {
              case "RED":
              case "ULPFEC":
                description.fecMechanisms.push(codec.name.toUpperCase());
                break;
              default:
                break;
            }
          }
        }
        SDPUtils2.matchPrefix(mediaSection, "a=extmap:").forEach((line2) => {
          description.headerExtensions.push(SDPUtils2.parseExtmap(line2));
        });
        const wildcardRtcpFb = SDPUtils2.matchPrefix(mediaSection, "a=rtcp-fb:* ").map(SDPUtils2.parseRtcpFb);
        description.codecs.forEach((codec) => {
          wildcardRtcpFb.forEach((fb) => {
            const duplicate = codec.rtcpFeedback.find((existingFeedback) => {
              return existingFeedback.type === fb.type && existingFeedback.parameter === fb.parameter;
            });
            if (!duplicate) {
              codec.rtcpFeedback.push(fb);
            }
          });
        });
        return description;
      };
      SDPUtils2.writeRtpDescription = function(kind, caps) {
        let sdp2 = "";
        sdp2 += "m=" + kind + " ";
        sdp2 += caps.codecs.length > 0 ? "9" : "0";
        sdp2 += " " + (caps.profile || "UDP/TLS/RTP/SAVPF") + " ";
        sdp2 += caps.codecs.map((codec) => {
          if (codec.preferredPayloadType !== void 0) {
            return codec.preferredPayloadType;
          }
          return codec.payloadType;
        }).join(" ") + "\r\n";
        sdp2 += "c=IN IP4 0.0.0.0\r\n";
        sdp2 += "a=rtcp:9 IN IP4 0.0.0.0\r\n";
        caps.codecs.forEach((codec) => {
          sdp2 += SDPUtils2.writeRtpMap(codec);
          sdp2 += SDPUtils2.writeFmtp(codec);
          sdp2 += SDPUtils2.writeRtcpFb(codec);
        });
        let maxptime = 0;
        caps.codecs.forEach((codec) => {
          if (codec.maxptime > maxptime) {
            maxptime = codec.maxptime;
          }
        });
        if (maxptime > 0) {
          sdp2 += "a=maxptime:" + maxptime + "\r\n";
        }
        if (caps.headerExtensions) {
          caps.headerExtensions.forEach((extension) => {
            sdp2 += SDPUtils2.writeExtmap(extension);
          });
        }
        return sdp2;
      };
      SDPUtils2.parseRtpEncodingParameters = function(mediaSection) {
        const encodingParameters = [];
        const description = SDPUtils2.parseRtpParameters(mediaSection);
        const hasRed = description.fecMechanisms.indexOf("RED") !== -1;
        const hasUlpfec = description.fecMechanisms.indexOf("ULPFEC") !== -1;
        const ssrcs = SDPUtils2.matchPrefix(mediaSection, "a=ssrc:").map((line2) => SDPUtils2.parseSsrcMedia(line2)).filter((parts) => parts.attribute === "cname");
        const primarySsrc = ssrcs.length > 0 && ssrcs[0].ssrc;
        let secondarySsrc;
        const flows = SDPUtils2.matchPrefix(mediaSection, "a=ssrc-group:FID").map((line2) => {
          const parts = line2.substring(17).split(" ");
          return parts.map((part) => parseInt(part, 10));
        });
        if (flows.length > 0 && flows[0].length > 1 && flows[0][0] === primarySsrc) {
          secondarySsrc = flows[0][1];
        }
        description.codecs.forEach((codec) => {
          if (codec.name.toUpperCase() === "RTX" && codec.parameters.apt) {
            let encParam = {
              ssrc: primarySsrc,
              codecPayloadType: parseInt(codec.parameters.apt, 10)
            };
            if (primarySsrc && secondarySsrc) {
              encParam.rtx = { ssrc: secondarySsrc };
            }
            encodingParameters.push(encParam);
            if (hasRed) {
              encParam = JSON.parse(JSON.stringify(encParam));
              encParam.fec = {
                ssrc: primarySsrc,
                mechanism: hasUlpfec ? "red+ulpfec" : "red"
              };
              encodingParameters.push(encParam);
            }
          }
        });
        if (encodingParameters.length === 0 && primarySsrc) {
          encodingParameters.push({
            ssrc: primarySsrc
          });
        }
        let bandwidth = SDPUtils2.matchPrefix(mediaSection, "b=");
        if (bandwidth.length) {
          if (bandwidth[0].indexOf("b=TIAS:") === 0) {
            bandwidth = parseInt(bandwidth[0].substring(7), 10);
          } else if (bandwidth[0].indexOf("b=AS:") === 0) {
            bandwidth = parseInt(bandwidth[0].substring(5), 10) * 1e3 * 0.95 - 50 * 40 * 8;
          } else {
            bandwidth = void 0;
          }
          encodingParameters.forEach((params) => {
            params.maxBitrate = bandwidth;
          });
        }
        return encodingParameters;
      };
      SDPUtils2.parseRtcpParameters = function(mediaSection) {
        const rtcpParameters = {};
        const remoteSsrc = SDPUtils2.matchPrefix(mediaSection, "a=ssrc:").map((line2) => SDPUtils2.parseSsrcMedia(line2)).filter((obj) => obj.attribute === "cname")[0];
        if (remoteSsrc) {
          rtcpParameters.cname = remoteSsrc.value;
          rtcpParameters.ssrc = remoteSsrc.ssrc;
        }
        const rsize = SDPUtils2.matchPrefix(mediaSection, "a=rtcp-rsize");
        rtcpParameters.reducedSize = rsize.length > 0;
        rtcpParameters.compound = rsize.length === 0;
        const mux = SDPUtils2.matchPrefix(mediaSection, "a=rtcp-mux");
        rtcpParameters.mux = mux.length > 0;
        return rtcpParameters;
      };
      SDPUtils2.writeRtcpParameters = function(rtcpParameters) {
        let sdp2 = "";
        if (rtcpParameters.reducedSize) {
          sdp2 += "a=rtcp-rsize\r\n";
        }
        if (rtcpParameters.mux) {
          sdp2 += "a=rtcp-mux\r\n";
        }
        if (rtcpParameters.ssrc !== void 0 && rtcpParameters.cname) {
          sdp2 += "a=ssrc:" + rtcpParameters.ssrc + " cname:" + rtcpParameters.cname + "\r\n";
        }
        return sdp2;
      };
      SDPUtils2.parseMsid = function(mediaSection) {
        let parts;
        const spec = SDPUtils2.matchPrefix(mediaSection, "a=msid:");
        if (spec.length === 1) {
          parts = spec[0].substring(7).split(" ");
          return { stream: parts[0], track: parts[1] };
        }
        const planB = SDPUtils2.matchPrefix(mediaSection, "a=ssrc:").map((line2) => SDPUtils2.parseSsrcMedia(line2)).filter((msidParts) => msidParts.attribute === "msid");
        if (planB.length > 0) {
          parts = planB[0].value.split(" ");
          return { stream: parts[0], track: parts[1] };
        }
      };
      SDPUtils2.parseSctpDescription = function(mediaSection) {
        const mline = SDPUtils2.parseMLine(mediaSection);
        const maxSizeLine = SDPUtils2.matchPrefix(mediaSection, "a=max-message-size:");
        let maxMessageSize;
        if (maxSizeLine.length > 0) {
          maxMessageSize = parseInt(maxSizeLine[0].substring(19), 10);
        }
        if (isNaN(maxMessageSize)) {
          maxMessageSize = 65536;
        }
        const sctpPort = SDPUtils2.matchPrefix(mediaSection, "a=sctp-port:");
        if (sctpPort.length > 0) {
          return {
            port: parseInt(sctpPort[0].substring(12), 10),
            protocol: mline.fmt,
            maxMessageSize
          };
        }
        const sctpMapLines = SDPUtils2.matchPrefix(mediaSection, "a=sctpmap:");
        if (sctpMapLines.length > 0) {
          const parts = sctpMapLines[0].substring(10).split(" ");
          return {
            port: parseInt(parts[0], 10),
            protocol: parts[1],
            maxMessageSize
          };
        }
      };
      SDPUtils2.writeSctpDescription = function(media, sctp) {
        let output = [];
        if (media.protocol !== "DTLS/SCTP") {
          output = [
            "m=" + media.kind + " 9 " + media.protocol + " " + sctp.protocol + "\r\n",
            "c=IN IP4 0.0.0.0\r\n",
            "a=sctp-port:" + sctp.port + "\r\n"
          ];
        } else {
          output = [
            "m=" + media.kind + " 9 " + media.protocol + " " + sctp.port + "\r\n",
            "c=IN IP4 0.0.0.0\r\n",
            "a=sctpmap:" + sctp.port + " " + sctp.protocol + " 65535\r\n"
          ];
        }
        if (sctp.maxMessageSize !== void 0) {
          output.push("a=max-message-size:" + sctp.maxMessageSize + "\r\n");
        }
        return output.join("");
      };
      SDPUtils2.generateSessionId = function() {
        return Math.random().toString().substr(2, 22);
      };
      SDPUtils2.writeSessionBoilerplate = function(sessId, sessVer, sessUser) {
        let sessionId;
        const version = sessVer !== void 0 ? sessVer : 2;
        if (sessId) {
          sessionId = sessId;
        } else {
          sessionId = SDPUtils2.generateSessionId();
        }
        const user = sessUser || "thisisadapterortc";
        return "v=0\r\no=" + user + " " + sessionId + " " + version + " IN IP4 127.0.0.1\r\ns=-\r\nt=0 0\r\n";
      };
      SDPUtils2.getDirection = function(mediaSection, sessionpart) {
        const lines = SDPUtils2.splitLines(mediaSection);
        for (let i = 0; i < lines.length; i++) {
          switch (lines[i]) {
            case "a=sendrecv":
            case "a=sendonly":
            case "a=recvonly":
            case "a=inactive":
              return lines[i].substring(2);
            default:
          }
        }
        if (sessionpart) {
          return SDPUtils2.getDirection(sessionpart);
        }
        return "sendrecv";
      };
      SDPUtils2.getKind = function(mediaSection) {
        const lines = SDPUtils2.splitLines(mediaSection);
        const mline = lines[0].split(" ");
        return mline[0].substring(2);
      };
      SDPUtils2.isRejected = function(mediaSection) {
        return mediaSection.split(" ", 2)[1] === "0";
      };
      SDPUtils2.parseMLine = function(mediaSection) {
        const lines = SDPUtils2.splitLines(mediaSection);
        const parts = lines[0].substring(2).split(" ");
        return {
          kind: parts[0],
          port: parseInt(parts[1], 10),
          protocol: parts[2],
          fmt: parts.slice(3).join(" ")
        };
      };
      SDPUtils2.parseOLine = function(mediaSection) {
        const line2 = SDPUtils2.matchPrefix(mediaSection, "o=")[0];
        const parts = line2.substring(2).split(" ");
        return {
          username: parts[0],
          sessionId: parts[1],
          sessionVersion: parseInt(parts[2], 10),
          netType: parts[3],
          addressType: parts[4],
          address: parts[5]
        };
      };
      SDPUtils2.isValidSDP = function(blob) {
        if (typeof blob !== "string" || blob.length === 0) {
          return false;
        }
        const lines = SDPUtils2.splitLines(blob);
        for (let i = 0; i < lines.length; i++) {
          if (lines[i].length < 2 || lines[i].charAt(1) !== "=") {
            return false;
          }
        }
        return true;
      };
      if (typeof module === "object") {
        module.exports = SDPUtils2;
      }
    }
  });

  // node_modules/qrcode-generator/qrcode.js
  var require_qrcode = __commonJS({
    "node_modules/qrcode-generator/qrcode.js"(exports, module) {
      var qrcode2 = (function() {
        var qrcode3 = function(typeNumber, errorCorrectionLevel) {
          var PAD0 = 236;
          var PAD1 = 17;
          var _typeNumber = typeNumber;
          var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
          var _modules = null;
          var _moduleCount = 0;
          var _dataCache = null;
          var _dataList = [];
          var _this = {};
          var makeImpl = function(test, maskPattern) {
            _moduleCount = _typeNumber * 4 + 17;
            _modules = (function(moduleCount) {
              var modules = new Array(moduleCount);
              for (var row = 0; row < moduleCount; row += 1) {
                modules[row] = new Array(moduleCount);
                for (var col = 0; col < moduleCount; col += 1) {
                  modules[row][col] = null;
                }
              }
              return modules;
            })(_moduleCount);
            setupPositionProbePattern(0, 0);
            setupPositionProbePattern(_moduleCount - 7, 0);
            setupPositionProbePattern(0, _moduleCount - 7);
            setupPositionAdjustPattern();
            setupTimingPattern();
            setupTypeInfo(test, maskPattern);
            if (_typeNumber >= 7) {
              setupTypeNumber(test);
            }
            if (_dataCache == null) {
              _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
            }
            mapData(_dataCache, maskPattern);
          };
          var setupPositionProbePattern = function(row, col) {
            for (var r = -1; r <= 7; r += 1) {
              if (row + r <= -1 || _moduleCount <= row + r) continue;
              for (var c = -1; c <= 7; c += 1) {
                if (col + c <= -1 || _moduleCount <= col + c) continue;
                if (0 <= r && r <= 6 && (c == 0 || c == 6) || 0 <= c && c <= 6 && (r == 0 || r == 6) || 2 <= r && r <= 4 && 2 <= c && c <= 4) {
                  _modules[row + r][col + c] = true;
                } else {
                  _modules[row + r][col + c] = false;
                }
              }
            }
          };
          var getBestMaskPattern = function() {
            var minLostPoint = 0;
            var pattern = 0;
            for (var i = 0; i < 8; i += 1) {
              makeImpl(true, i);
              var lostPoint = QRUtil.getLostPoint(_this);
              if (i == 0 || minLostPoint > lostPoint) {
                minLostPoint = lostPoint;
                pattern = i;
              }
            }
            return pattern;
          };
          var setupTimingPattern = function() {
            for (var r = 8; r < _moduleCount - 8; r += 1) {
              if (_modules[r][6] != null) {
                continue;
              }
              _modules[r][6] = r % 2 == 0;
            }
            for (var c = 8; c < _moduleCount - 8; c += 1) {
              if (_modules[6][c] != null) {
                continue;
              }
              _modules[6][c] = c % 2 == 0;
            }
          };
          var setupPositionAdjustPattern = function() {
            var pos = QRUtil.getPatternPosition(_typeNumber);
            for (var i = 0; i < pos.length; i += 1) {
              for (var j = 0; j < pos.length; j += 1) {
                var row = pos[i];
                var col = pos[j];
                if (_modules[row][col] != null) {
                  continue;
                }
                for (var r = -2; r <= 2; r += 1) {
                  for (var c = -2; c <= 2; c += 1) {
                    if (r == -2 || r == 2 || c == -2 || c == 2 || r == 0 && c == 0) {
                      _modules[row + r][col + c] = true;
                    } else {
                      _modules[row + r][col + c] = false;
                    }
                  }
                }
              }
            }
          };
          var setupTypeNumber = function(test) {
            var bits = QRUtil.getBCHTypeNumber(_typeNumber);
            for (var i = 0; i < 18; i += 1) {
              var mod = !test && (bits >> i & 1) == 1;
              _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
            }
            for (var i = 0; i < 18; i += 1) {
              var mod = !test && (bits >> i & 1) == 1;
              _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
            }
          };
          var setupTypeInfo = function(test, maskPattern) {
            var data = _errorCorrectionLevel << 3 | maskPattern;
            var bits = QRUtil.getBCHTypeInfo(data);
            for (var i = 0; i < 15; i += 1) {
              var mod = !test && (bits >> i & 1) == 1;
              if (i < 6) {
                _modules[i][8] = mod;
              } else if (i < 8) {
                _modules[i + 1][8] = mod;
              } else {
                _modules[_moduleCount - 15 + i][8] = mod;
              }
            }
            for (var i = 0; i < 15; i += 1) {
              var mod = !test && (bits >> i & 1) == 1;
              if (i < 8) {
                _modules[8][_moduleCount - i - 1] = mod;
              } else if (i < 9) {
                _modules[8][15 - i - 1 + 1] = mod;
              } else {
                _modules[8][15 - i - 1] = mod;
              }
            }
            _modules[_moduleCount - 8][8] = !test;
          };
          var mapData = function(data, maskPattern) {
            var inc = -1;
            var row = _moduleCount - 1;
            var bitIndex = 7;
            var byteIndex = 0;
            var maskFunc = QRUtil.getMaskFunction(maskPattern);
            for (var col = _moduleCount - 1; col > 0; col -= 2) {
              if (col == 6) col -= 1;
              while (true) {
                for (var c = 0; c < 2; c += 1) {
                  if (_modules[row][col - c] == null) {
                    var dark2 = false;
                    if (byteIndex < data.length) {
                      dark2 = (data[byteIndex] >>> bitIndex & 1) == 1;
                    }
                    var mask = maskFunc(row, col - c);
                    if (mask) {
                      dark2 = !dark2;
                    }
                    _modules[row][col - c] = dark2;
                    bitIndex -= 1;
                    if (bitIndex == -1) {
                      byteIndex += 1;
                      bitIndex = 7;
                    }
                  }
                }
                row += inc;
                if (row < 0 || _moduleCount <= row) {
                  row -= inc;
                  inc = -inc;
                  break;
                }
              }
            }
          };
          var createBytes = function(buffer, rsBlocks) {
            var offset = 0;
            var maxDcCount = 0;
            var maxEcCount = 0;
            var dcdata = new Array(rsBlocks.length);
            var ecdata = new Array(rsBlocks.length);
            for (var r = 0; r < rsBlocks.length; r += 1) {
              var dcCount = rsBlocks[r].dataCount;
              var ecCount = rsBlocks[r].totalCount - dcCount;
              maxDcCount = Math.max(maxDcCount, dcCount);
              maxEcCount = Math.max(maxEcCount, ecCount);
              dcdata[r] = new Array(dcCount);
              for (var i = 0; i < dcdata[r].length; i += 1) {
                dcdata[r][i] = 255 & buffer.getBuffer()[i + offset];
              }
              offset += dcCount;
              var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
              var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);
              var modPoly = rawPoly.mod(rsPoly);
              ecdata[r] = new Array(rsPoly.getLength() - 1);
              for (var i = 0; i < ecdata[r].length; i += 1) {
                var modIndex = i + modPoly.getLength() - ecdata[r].length;
                ecdata[r][i] = modIndex >= 0 ? modPoly.getAt(modIndex) : 0;
              }
            }
            var totalCodeCount = 0;
            for (var i = 0; i < rsBlocks.length; i += 1) {
              totalCodeCount += rsBlocks[i].totalCount;
            }
            var data = new Array(totalCodeCount);
            var index = 0;
            for (var i = 0; i < maxDcCount; i += 1) {
              for (var r = 0; r < rsBlocks.length; r += 1) {
                if (i < dcdata[r].length) {
                  data[index] = dcdata[r][i];
                  index += 1;
                }
              }
            }
            for (var i = 0; i < maxEcCount; i += 1) {
              for (var r = 0; r < rsBlocks.length; r += 1) {
                if (i < ecdata[r].length) {
                  data[index] = ecdata[r][i];
                  index += 1;
                }
              }
            }
            return data;
          };
          var createData = function(typeNumber2, errorCorrectionLevel2, dataList) {
            var rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, errorCorrectionLevel2);
            var buffer = qrBitBuffer();
            for (var i = 0; i < dataList.length; i += 1) {
              var data = dataList[i];
              buffer.put(data.getMode(), 4);
              buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
              data.write(buffer);
            }
            var totalDataCount = 0;
            for (var i = 0; i < rsBlocks.length; i += 1) {
              totalDataCount += rsBlocks[i].dataCount;
            }
            if (buffer.getLengthInBits() > totalDataCount * 8) {
              throw "code length overflow. (" + buffer.getLengthInBits() + ">" + totalDataCount * 8 + ")";
            }
            if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
              buffer.put(0, 4);
            }
            while (buffer.getLengthInBits() % 8 != 0) {
              buffer.putBit(false);
            }
            while (true) {
              if (buffer.getLengthInBits() >= totalDataCount * 8) {
                break;
              }
              buffer.put(PAD0, 8);
              if (buffer.getLengthInBits() >= totalDataCount * 8) {
                break;
              }
              buffer.put(PAD1, 8);
            }
            return createBytes(buffer, rsBlocks);
          };
          _this.addData = function(data, mode) {
            mode = mode || "Byte";
            var newData = null;
            switch (mode) {
              case "Numeric":
                newData = qrNumber(data);
                break;
              case "Alphanumeric":
                newData = qrAlphaNum(data);
                break;
              case "Byte":
                newData = qr8BitByte(data);
                break;
              case "Kanji":
                newData = qrKanji(data);
                break;
              default:
                throw "mode:" + mode;
            }
            _dataList.push(newData);
            _dataCache = null;
          };
          _this.isDark = function(row, col) {
            if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
              throw row + "," + col;
            }
            return _modules[row][col];
          };
          _this.getModuleCount = function() {
            return _moduleCount;
          };
          _this.make = function() {
            if (_typeNumber < 1) {
              var typeNumber2 = 1;
              for (; typeNumber2 < 40; typeNumber2++) {
                var rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, _errorCorrectionLevel);
                var buffer = qrBitBuffer();
                for (var i = 0; i < _dataList.length; i++) {
                  var data = _dataList[i];
                  buffer.put(data.getMode(), 4);
                  buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
                  data.write(buffer);
                }
                var totalDataCount = 0;
                for (var i = 0; i < rsBlocks.length; i++) {
                  totalDataCount += rsBlocks[i].dataCount;
                }
                if (buffer.getLengthInBits() <= totalDataCount * 8) {
                  break;
                }
              }
              _typeNumber = typeNumber2;
            }
            makeImpl(false, getBestMaskPattern());
          };
          _this.createTableTag = function(cellSize, margin) {
            cellSize = cellSize || 2;
            margin = typeof margin == "undefined" ? cellSize * 4 : margin;
            var qrHtml = "";
            qrHtml += '<table style="';
            qrHtml += " border-width: 0px; border-style: none;";
            qrHtml += " border-collapse: collapse;";
            qrHtml += " padding: 0px; margin: " + margin + "px;";
            qrHtml += '">';
            qrHtml += "<tbody>";
            for (var r = 0; r < _this.getModuleCount(); r += 1) {
              qrHtml += "<tr>";
              for (var c = 0; c < _this.getModuleCount(); c += 1) {
                qrHtml += '<td style="';
                qrHtml += " border-width: 0px; border-style: none;";
                qrHtml += " border-collapse: collapse;";
                qrHtml += " padding: 0px; margin: 0px;";
                qrHtml += " width: " + cellSize + "px;";
                qrHtml += " height: " + cellSize + "px;";
                qrHtml += " background-color: ";
                qrHtml += _this.isDark(r, c) ? "#000000" : "#ffffff";
                qrHtml += ";";
                qrHtml += '"/>';
              }
              qrHtml += "</tr>";
            }
            qrHtml += "</tbody>";
            qrHtml += "</table>";
            return qrHtml;
          };
          _this.createSvgTag = function(cellSize, margin, alt, title) {
            var opts = {};
            if (typeof arguments[0] == "object") {
              opts = arguments[0];
              cellSize = opts.cellSize;
              margin = opts.margin;
              alt = opts.alt;
              title = opts.title;
            }
            cellSize = cellSize || 2;
            margin = typeof margin == "undefined" ? cellSize * 4 : margin;
            alt = typeof alt === "string" ? { text: alt } : alt || {};
            alt.text = alt.text || null;
            alt.id = alt.text ? alt.id || "qrcode-description" : null;
            title = typeof title === "string" ? { text: title } : title || {};
            title.text = title.text || null;
            title.id = title.text ? title.id || "qrcode-title" : null;
            var size = _this.getModuleCount() * cellSize + margin * 2;
            var c, mc, r, mr, qrSvg = "", rect;
            rect = "l" + cellSize + ",0 0," + cellSize + " -" + cellSize + ",0 0,-" + cellSize + "z ";
            qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
            qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : "";
            qrSvg += ' viewBox="0 0 ' + size + " " + size + '" ';
            qrSvg += ' preserveAspectRatio="xMinYMin meet"';
            qrSvg += title.text || alt.text ? ' role="img" aria-labelledby="' + escapeXml([title.id, alt.id].join(" ").trim()) + '"' : "";
            qrSvg += ">";
            qrSvg += title.text ? '<title id="' + escapeXml(title.id) + '">' + escapeXml(title.text) + "</title>" : "";
            qrSvg += alt.text ? '<description id="' + escapeXml(alt.id) + '">' + escapeXml(alt.text) + "</description>" : "";
            qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
            qrSvg += '<path d="';
            for (r = 0; r < _this.getModuleCount(); r += 1) {
              mr = r * cellSize + margin;
              for (c = 0; c < _this.getModuleCount(); c += 1) {
                if (_this.isDark(r, c)) {
                  mc = c * cellSize + margin;
                  qrSvg += "M" + mc + "," + mr + rect;
                }
              }
            }
            qrSvg += '" stroke="transparent" fill="black"/>';
            qrSvg += "</svg>";
            return qrSvg;
          };
          _this.createDataURL = function(cellSize, margin) {
            cellSize = cellSize || 2;
            margin = typeof margin == "undefined" ? cellSize * 4 : margin;
            var size = _this.getModuleCount() * cellSize + margin * 2;
            var min = margin;
            var max = size - margin;
            return createDataURL(size, size, function(x, y) {
              if (min <= x && x < max && min <= y && y < max) {
                var c = Math.floor((x - min) / cellSize);
                var r = Math.floor((y - min) / cellSize);
                return _this.isDark(r, c) ? 0 : 1;
              } else {
                return 1;
              }
            });
          };
          _this.createImgTag = function(cellSize, margin, alt) {
            cellSize = cellSize || 2;
            margin = typeof margin == "undefined" ? cellSize * 4 : margin;
            var size = _this.getModuleCount() * cellSize + margin * 2;
            var img = "";
            img += "<img";
            img += ' src="';
            img += _this.createDataURL(cellSize, margin);
            img += '"';
            img += ' width="';
            img += size;
            img += '"';
            img += ' height="';
            img += size;
            img += '"';
            if (alt) {
              img += ' alt="';
              img += escapeXml(alt);
              img += '"';
            }
            img += "/>";
            return img;
          };
          var escapeXml = function(s) {
            var escaped = "";
            for (var i = 0; i < s.length; i += 1) {
              var c = s.charAt(i);
              switch (c) {
                case "<":
                  escaped += "&lt;";
                  break;
                case ">":
                  escaped += "&gt;";
                  break;
                case "&":
                  escaped += "&amp;";
                  break;
                case '"':
                  escaped += "&quot;";
                  break;
                default:
                  escaped += c;
                  break;
              }
            }
            return escaped;
          };
          var _createHalfASCII = function(margin) {
            var cellSize = 1;
            margin = typeof margin == "undefined" ? cellSize * 2 : margin;
            var size = _this.getModuleCount() * cellSize + margin * 2;
            var min = margin;
            var max = size - margin;
            var y, x, r1, r2, p;
            var blocks = {
              "\u2588\u2588": "\u2588",
              "\u2588 ": "\u2580",
              " \u2588": "\u2584",
              "  ": " "
            };
            var blocksLastLineNoMargin = {
              "\u2588\u2588": "\u2580",
              "\u2588 ": "\u2580",
              " \u2588": " ",
              "  ": " "
            };
            var ascii = "";
            for (y = 0; y < size; y += 2) {
              r1 = Math.floor((y - min) / cellSize);
              r2 = Math.floor((y + 1 - min) / cellSize);
              for (x = 0; x < size; x += 1) {
                p = "\u2588";
                if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
                  p = " ";
                }
                if (min <= x && x < max && min <= y + 1 && y + 1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
                  p += " ";
                } else {
                  p += "\u2588";
                }
                ascii += margin < 1 && y + 1 >= max ? blocksLastLineNoMargin[p] : blocks[p];
              }
              ascii += "\n";
            }
            if (size % 2 && margin > 0) {
              return ascii.substring(0, ascii.length - size - 1) + Array(size + 1).join("\u2580");
            }
            return ascii.substring(0, ascii.length - 1);
          };
          _this.createASCII = function(cellSize, margin) {
            cellSize = cellSize || 1;
            if (cellSize < 2) {
              return _createHalfASCII(margin);
            }
            cellSize -= 1;
            margin = typeof margin == "undefined" ? cellSize * 2 : margin;
            var size = _this.getModuleCount() * cellSize + margin * 2;
            var min = margin;
            var max = size - margin;
            var y, x, r, p;
            var white = Array(cellSize + 1).join("\u2588\u2588");
            var black = Array(cellSize + 1).join("  ");
            var ascii = "";
            var line2 = "";
            for (y = 0; y < size; y += 1) {
              r = Math.floor((y - min) / cellSize);
              line2 = "";
              for (x = 0; x < size; x += 1) {
                p = 1;
                if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
                  p = 0;
                }
                line2 += p ? white : black;
              }
              for (r = 0; r < cellSize; r += 1) {
                ascii += line2 + "\n";
              }
            }
            return ascii.substring(0, ascii.length - 1);
          };
          _this.renderTo2dContext = function(context, cellSize) {
            cellSize = cellSize || 2;
            var length = _this.getModuleCount();
            for (var row = 0; row < length; row++) {
              for (var col = 0; col < length; col++) {
                context.fillStyle = _this.isDark(row, col) ? "black" : "white";
                context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
              }
            }
          };
          return _this;
        };
        qrcode3.stringToBytesFuncs = {
          "default": function(s) {
            var bytes = [];
            for (var i = 0; i < s.length; i += 1) {
              var c = s.charCodeAt(i);
              bytes.push(c & 255);
            }
            return bytes;
          }
        };
        qrcode3.stringToBytes = qrcode3.stringToBytesFuncs["default"];
        qrcode3.createStringToBytes = function(unicodeData, numChars) {
          var unicodeMap = (function() {
            var bin = base64DecodeInputStream(unicodeData);
            var read = function() {
              var b = bin.read();
              if (b == -1) throw "eof";
              return b;
            };
            var count = 0;
            var unicodeMap2 = {};
            while (true) {
              var b0 = bin.read();
              if (b0 == -1) break;
              var b1 = read();
              var b2 = read();
              var b3 = read();
              var k = String.fromCharCode(b0 << 8 | b1);
              var v = b2 << 8 | b3;
              unicodeMap2[k] = v;
              count += 1;
            }
            if (count != numChars) {
              throw count + " != " + numChars;
            }
            return unicodeMap2;
          })();
          var unknownChar = "?".charCodeAt(0);
          return function(s) {
            var bytes = [];
            for (var i = 0; i < s.length; i += 1) {
              var c = s.charCodeAt(i);
              if (c < 128) {
                bytes.push(c);
              } else {
                var b = unicodeMap[s.charAt(i)];
                if (typeof b == "number") {
                  if ((b & 255) == b) {
                    bytes.push(b);
                  } else {
                    bytes.push(b >>> 8);
                    bytes.push(b & 255);
                  }
                } else {
                  bytes.push(unknownChar);
                }
              }
            }
            return bytes;
          };
        };
        var QRMode = {
          MODE_NUMBER: 1 << 0,
          MODE_ALPHA_NUM: 1 << 1,
          MODE_8BIT_BYTE: 1 << 2,
          MODE_KANJI: 1 << 3
        };
        var QRErrorCorrectionLevel = {
          L: 1,
          M: 0,
          Q: 3,
          H: 2
        };
        var QRMaskPattern = {
          PATTERN000: 0,
          PATTERN001: 1,
          PATTERN010: 2,
          PATTERN011: 3,
          PATTERN100: 4,
          PATTERN101: 5,
          PATTERN110: 6,
          PATTERN111: 7
        };
        var QRUtil = (function() {
          var PATTERN_POSITION_TABLE = [
            [],
            [6, 18],
            [6, 22],
            [6, 26],
            [6, 30],
            [6, 34],
            [6, 22, 38],
            [6, 24, 42],
            [6, 26, 46],
            [6, 28, 50],
            [6, 30, 54],
            [6, 32, 58],
            [6, 34, 62],
            [6, 26, 46, 66],
            [6, 26, 48, 70],
            [6, 26, 50, 74],
            [6, 30, 54, 78],
            [6, 30, 56, 82],
            [6, 30, 58, 86],
            [6, 34, 62, 90],
            [6, 28, 50, 72, 94],
            [6, 26, 50, 74, 98],
            [6, 30, 54, 78, 102],
            [6, 28, 54, 80, 106],
            [6, 32, 58, 84, 110],
            [6, 30, 58, 86, 114],
            [6, 34, 62, 90, 118],
            [6, 26, 50, 74, 98, 122],
            [6, 30, 54, 78, 102, 126],
            [6, 26, 52, 78, 104, 130],
            [6, 30, 56, 82, 108, 134],
            [6, 34, 60, 86, 112, 138],
            [6, 30, 58, 86, 114, 142],
            [6, 34, 62, 90, 118, 146],
            [6, 30, 54, 78, 102, 126, 150],
            [6, 24, 50, 76, 102, 128, 154],
            [6, 28, 54, 80, 106, 132, 158],
            [6, 32, 58, 84, 110, 136, 162],
            [6, 26, 54, 82, 110, 138, 166],
            [6, 30, 58, 86, 114, 142, 170]
          ];
          var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
          var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
          var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
          var _this = {};
          var getBCHDigit = function(data) {
            var digit = 0;
            while (data != 0) {
              digit += 1;
              data >>>= 1;
            }
            return digit;
          };
          _this.getBCHTypeInfo = function(data) {
            var d = data << 10;
            while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
              d ^= G15 << getBCHDigit(d) - getBCHDigit(G15);
            }
            return (data << 10 | d) ^ G15_MASK;
          };
          _this.getBCHTypeNumber = function(data) {
            var d = data << 12;
            while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
              d ^= G18 << getBCHDigit(d) - getBCHDigit(G18);
            }
            return data << 12 | d;
          };
          _this.getPatternPosition = function(typeNumber) {
            return PATTERN_POSITION_TABLE[typeNumber - 1];
          };
          _this.getMaskFunction = function(maskPattern) {
            switch (maskPattern) {
              case QRMaskPattern.PATTERN000:
                return function(i, j) {
                  return (i + j) % 2 == 0;
                };
              case QRMaskPattern.PATTERN001:
                return function(i, j) {
                  return i % 2 == 0;
                };
              case QRMaskPattern.PATTERN010:
                return function(i, j) {
                  return j % 3 == 0;
                };
              case QRMaskPattern.PATTERN011:
                return function(i, j) {
                  return (i + j) % 3 == 0;
                };
              case QRMaskPattern.PATTERN100:
                return function(i, j) {
                  return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 == 0;
                };
              case QRMaskPattern.PATTERN101:
                return function(i, j) {
                  return i * j % 2 + i * j % 3 == 0;
                };
              case QRMaskPattern.PATTERN110:
                return function(i, j) {
                  return (i * j % 2 + i * j % 3) % 2 == 0;
                };
              case QRMaskPattern.PATTERN111:
                return function(i, j) {
                  return (i * j % 3 + (i + j) % 2) % 2 == 0;
                };
              default:
                throw "bad maskPattern:" + maskPattern;
            }
          };
          _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
            var a = qrPolynomial([1], 0);
            for (var i = 0; i < errorCorrectLength; i += 1) {
              a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0));
            }
            return a;
          };
          _this.getLengthInBits = function(mode, type) {
            if (1 <= type && type < 10) {
              switch (mode) {
                case QRMode.MODE_NUMBER:
                  return 10;
                case QRMode.MODE_ALPHA_NUM:
                  return 9;
                case QRMode.MODE_8BIT_BYTE:
                  return 8;
                case QRMode.MODE_KANJI:
                  return 8;
                default:
                  throw "mode:" + mode;
              }
            } else if (type < 27) {
              switch (mode) {
                case QRMode.MODE_NUMBER:
                  return 12;
                case QRMode.MODE_ALPHA_NUM:
                  return 11;
                case QRMode.MODE_8BIT_BYTE:
                  return 16;
                case QRMode.MODE_KANJI:
                  return 10;
                default:
                  throw "mode:" + mode;
              }
            } else if (type < 41) {
              switch (mode) {
                case QRMode.MODE_NUMBER:
                  return 14;
                case QRMode.MODE_ALPHA_NUM:
                  return 13;
                case QRMode.MODE_8BIT_BYTE:
                  return 16;
                case QRMode.MODE_KANJI:
                  return 12;
                default:
                  throw "mode:" + mode;
              }
            } else {
              throw "type:" + type;
            }
          };
          _this.getLostPoint = function(qrcode4) {
            var moduleCount = qrcode4.getModuleCount();
            var lostPoint = 0;
            for (var row = 0; row < moduleCount; row += 1) {
              for (var col = 0; col < moduleCount; col += 1) {
                var sameCount = 0;
                var dark2 = qrcode4.isDark(row, col);
                for (var r = -1; r <= 1; r += 1) {
                  if (row + r < 0 || moduleCount <= row + r) {
                    continue;
                  }
                  for (var c = -1; c <= 1; c += 1) {
                    if (col + c < 0 || moduleCount <= col + c) {
                      continue;
                    }
                    if (r == 0 && c == 0) {
                      continue;
                    }
                    if (dark2 == qrcode4.isDark(row + r, col + c)) {
                      sameCount += 1;
                    }
                  }
                }
                if (sameCount > 5) {
                  lostPoint += 3 + sameCount - 5;
                }
              }
            }
            ;
            for (var row = 0; row < moduleCount - 1; row += 1) {
              for (var col = 0; col < moduleCount - 1; col += 1) {
                var count = 0;
                if (qrcode4.isDark(row, col)) count += 1;
                if (qrcode4.isDark(row + 1, col)) count += 1;
                if (qrcode4.isDark(row, col + 1)) count += 1;
                if (qrcode4.isDark(row + 1, col + 1)) count += 1;
                if (count == 0 || count == 4) {
                  lostPoint += 3;
                }
              }
            }
            for (var row = 0; row < moduleCount; row += 1) {
              for (var col = 0; col < moduleCount - 6; col += 1) {
                if (qrcode4.isDark(row, col) && !qrcode4.isDark(row, col + 1) && qrcode4.isDark(row, col + 2) && qrcode4.isDark(row, col + 3) && qrcode4.isDark(row, col + 4) && !qrcode4.isDark(row, col + 5) && qrcode4.isDark(row, col + 6)) {
                  lostPoint += 40;
                }
              }
            }
            for (var col = 0; col < moduleCount; col += 1) {
              for (var row = 0; row < moduleCount - 6; row += 1) {
                if (qrcode4.isDark(row, col) && !qrcode4.isDark(row + 1, col) && qrcode4.isDark(row + 2, col) && qrcode4.isDark(row + 3, col) && qrcode4.isDark(row + 4, col) && !qrcode4.isDark(row + 5, col) && qrcode4.isDark(row + 6, col)) {
                  lostPoint += 40;
                }
              }
            }
            var darkCount = 0;
            for (var col = 0; col < moduleCount; col += 1) {
              for (var row = 0; row < moduleCount; row += 1) {
                if (qrcode4.isDark(row, col)) {
                  darkCount += 1;
                }
              }
            }
            var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
            lostPoint += ratio * 10;
            return lostPoint;
          };
          return _this;
        })();
        var QRMath = (function() {
          var EXP_TABLE = new Array(256);
          var LOG_TABLE = new Array(256);
          for (var i = 0; i < 8; i += 1) {
            EXP_TABLE[i] = 1 << i;
          }
          for (var i = 8; i < 256; i += 1) {
            EXP_TABLE[i] = EXP_TABLE[i - 4] ^ EXP_TABLE[i - 5] ^ EXP_TABLE[i - 6] ^ EXP_TABLE[i - 8];
          }
          for (var i = 0; i < 255; i += 1) {
            LOG_TABLE[EXP_TABLE[i]] = i;
          }
          var _this = {};
          _this.glog = function(n) {
            if (n < 1) {
              throw "glog(" + n + ")";
            }
            return LOG_TABLE[n];
          };
          _this.gexp = function(n) {
            while (n < 0) {
              n += 255;
            }
            while (n >= 256) {
              n -= 255;
            }
            return EXP_TABLE[n];
          };
          return _this;
        })();
        function qrPolynomial(num, shift) {
          if (typeof num.length == "undefined") {
            throw num.length + "/" + shift;
          }
          var _num = (function() {
            var offset = 0;
            while (offset < num.length && num[offset] == 0) {
              offset += 1;
            }
            var _num2 = new Array(num.length - offset + shift);
            for (var i = 0; i < num.length - offset; i += 1) {
              _num2[i] = num[i + offset];
            }
            return _num2;
          })();
          var _this = {};
          _this.getAt = function(index) {
            return _num[index];
          };
          _this.getLength = function() {
            return _num.length;
          };
          _this.multiply = function(e) {
            var num2 = new Array(_this.getLength() + e.getLength() - 1);
            for (var i = 0; i < _this.getLength(); i += 1) {
              for (var j = 0; j < e.getLength(); j += 1) {
                num2[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i)) + QRMath.glog(e.getAt(j)));
              }
            }
            return qrPolynomial(num2, 0);
          };
          _this.mod = function(e) {
            if (_this.getLength() - e.getLength() < 0) {
              return _this;
            }
            var ratio = QRMath.glog(_this.getAt(0)) - QRMath.glog(e.getAt(0));
            var num2 = new Array(_this.getLength());
            for (var i = 0; i < _this.getLength(); i += 1) {
              num2[i] = _this.getAt(i);
            }
            for (var i = 0; i < e.getLength(); i += 1) {
              num2[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i)) + ratio);
            }
            return qrPolynomial(num2, 0).mod(e);
          };
          return _this;
        }
        ;
        var QRRSBlock = (function() {
          var RS_BLOCK_TABLE = [
            // L
            // M
            // Q
            // H
            // 1
            [1, 26, 19],
            [1, 26, 16],
            [1, 26, 13],
            [1, 26, 9],
            // 2
            [1, 44, 34],
            [1, 44, 28],
            [1, 44, 22],
            [1, 44, 16],
            // 3
            [1, 70, 55],
            [1, 70, 44],
            [2, 35, 17],
            [2, 35, 13],
            // 4
            [1, 100, 80],
            [2, 50, 32],
            [2, 50, 24],
            [4, 25, 9],
            // 5
            [1, 134, 108],
            [2, 67, 43],
            [2, 33, 15, 2, 34, 16],
            [2, 33, 11, 2, 34, 12],
            // 6
            [2, 86, 68],
            [4, 43, 27],
            [4, 43, 19],
            [4, 43, 15],
            // 7
            [2, 98, 78],
            [4, 49, 31],
            [2, 32, 14, 4, 33, 15],
            [4, 39, 13, 1, 40, 14],
            // 8
            [2, 121, 97],
            [2, 60, 38, 2, 61, 39],
            [4, 40, 18, 2, 41, 19],
            [4, 40, 14, 2, 41, 15],
            // 9
            [2, 146, 116],
            [3, 58, 36, 2, 59, 37],
            [4, 36, 16, 4, 37, 17],
            [4, 36, 12, 4, 37, 13],
            // 10
            [2, 86, 68, 2, 87, 69],
            [4, 69, 43, 1, 70, 44],
            [6, 43, 19, 2, 44, 20],
            [6, 43, 15, 2, 44, 16],
            // 11
            [4, 101, 81],
            [1, 80, 50, 4, 81, 51],
            [4, 50, 22, 4, 51, 23],
            [3, 36, 12, 8, 37, 13],
            // 12
            [2, 116, 92, 2, 117, 93],
            [6, 58, 36, 2, 59, 37],
            [4, 46, 20, 6, 47, 21],
            [7, 42, 14, 4, 43, 15],
            // 13
            [4, 133, 107],
            [8, 59, 37, 1, 60, 38],
            [8, 44, 20, 4, 45, 21],
            [12, 33, 11, 4, 34, 12],
            // 14
            [3, 145, 115, 1, 146, 116],
            [4, 64, 40, 5, 65, 41],
            [11, 36, 16, 5, 37, 17],
            [11, 36, 12, 5, 37, 13],
            // 15
            [5, 109, 87, 1, 110, 88],
            [5, 65, 41, 5, 66, 42],
            [5, 54, 24, 7, 55, 25],
            [11, 36, 12, 7, 37, 13],
            // 16
            [5, 122, 98, 1, 123, 99],
            [7, 73, 45, 3, 74, 46],
            [15, 43, 19, 2, 44, 20],
            [3, 45, 15, 13, 46, 16],
            // 17
            [1, 135, 107, 5, 136, 108],
            [10, 74, 46, 1, 75, 47],
            [1, 50, 22, 15, 51, 23],
            [2, 42, 14, 17, 43, 15],
            // 18
            [5, 150, 120, 1, 151, 121],
            [9, 69, 43, 4, 70, 44],
            [17, 50, 22, 1, 51, 23],
            [2, 42, 14, 19, 43, 15],
            // 19
            [3, 141, 113, 4, 142, 114],
            [3, 70, 44, 11, 71, 45],
            [17, 47, 21, 4, 48, 22],
            [9, 39, 13, 16, 40, 14],
            // 20
            [3, 135, 107, 5, 136, 108],
            [3, 67, 41, 13, 68, 42],
            [15, 54, 24, 5, 55, 25],
            [15, 43, 15, 10, 44, 16],
            // 21
            [4, 144, 116, 4, 145, 117],
            [17, 68, 42],
            [17, 50, 22, 6, 51, 23],
            [19, 46, 16, 6, 47, 17],
            // 22
            [2, 139, 111, 7, 140, 112],
            [17, 74, 46],
            [7, 54, 24, 16, 55, 25],
            [34, 37, 13],
            // 23
            [4, 151, 121, 5, 152, 122],
            [4, 75, 47, 14, 76, 48],
            [11, 54, 24, 14, 55, 25],
            [16, 45, 15, 14, 46, 16],
            // 24
            [6, 147, 117, 4, 148, 118],
            [6, 73, 45, 14, 74, 46],
            [11, 54, 24, 16, 55, 25],
            [30, 46, 16, 2, 47, 17],
            // 25
            [8, 132, 106, 4, 133, 107],
            [8, 75, 47, 13, 76, 48],
            [7, 54, 24, 22, 55, 25],
            [22, 45, 15, 13, 46, 16],
            // 26
            [10, 142, 114, 2, 143, 115],
            [19, 74, 46, 4, 75, 47],
            [28, 50, 22, 6, 51, 23],
            [33, 46, 16, 4, 47, 17],
            // 27
            [8, 152, 122, 4, 153, 123],
            [22, 73, 45, 3, 74, 46],
            [8, 53, 23, 26, 54, 24],
            [12, 45, 15, 28, 46, 16],
            // 28
            [3, 147, 117, 10, 148, 118],
            [3, 73, 45, 23, 74, 46],
            [4, 54, 24, 31, 55, 25],
            [11, 45, 15, 31, 46, 16],
            // 29
            [7, 146, 116, 7, 147, 117],
            [21, 73, 45, 7, 74, 46],
            [1, 53, 23, 37, 54, 24],
            [19, 45, 15, 26, 46, 16],
            // 30
            [5, 145, 115, 10, 146, 116],
            [19, 75, 47, 10, 76, 48],
            [15, 54, 24, 25, 55, 25],
            [23, 45, 15, 25, 46, 16],
            // 31
            [13, 145, 115, 3, 146, 116],
            [2, 74, 46, 29, 75, 47],
            [42, 54, 24, 1, 55, 25],
            [23, 45, 15, 28, 46, 16],
            // 32
            [17, 145, 115],
            [10, 74, 46, 23, 75, 47],
            [10, 54, 24, 35, 55, 25],
            [19, 45, 15, 35, 46, 16],
            // 33
            [17, 145, 115, 1, 146, 116],
            [14, 74, 46, 21, 75, 47],
            [29, 54, 24, 19, 55, 25],
            [11, 45, 15, 46, 46, 16],
            // 34
            [13, 145, 115, 6, 146, 116],
            [14, 74, 46, 23, 75, 47],
            [44, 54, 24, 7, 55, 25],
            [59, 46, 16, 1, 47, 17],
            // 35
            [12, 151, 121, 7, 152, 122],
            [12, 75, 47, 26, 76, 48],
            [39, 54, 24, 14, 55, 25],
            [22, 45, 15, 41, 46, 16],
            // 36
            [6, 151, 121, 14, 152, 122],
            [6, 75, 47, 34, 76, 48],
            [46, 54, 24, 10, 55, 25],
            [2, 45, 15, 64, 46, 16],
            // 37
            [17, 152, 122, 4, 153, 123],
            [29, 74, 46, 14, 75, 47],
            [49, 54, 24, 10, 55, 25],
            [24, 45, 15, 46, 46, 16],
            // 38
            [4, 152, 122, 18, 153, 123],
            [13, 74, 46, 32, 75, 47],
            [48, 54, 24, 14, 55, 25],
            [42, 45, 15, 32, 46, 16],
            // 39
            [20, 147, 117, 4, 148, 118],
            [40, 75, 47, 7, 76, 48],
            [43, 54, 24, 22, 55, 25],
            [10, 45, 15, 67, 46, 16],
            // 40
            [19, 148, 118, 6, 149, 119],
            [18, 75, 47, 31, 76, 48],
            [34, 54, 24, 34, 55, 25],
            [20, 45, 15, 61, 46, 16]
          ];
          var qrRSBlock = function(totalCount, dataCount) {
            var _this2 = {};
            _this2.totalCount = totalCount;
            _this2.dataCount = dataCount;
            return _this2;
          };
          var _this = {};
          var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {
            switch (errorCorrectionLevel) {
              case QRErrorCorrectionLevel.L:
                return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
              case QRErrorCorrectionLevel.M:
                return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
              case QRErrorCorrectionLevel.Q:
                return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
              case QRErrorCorrectionLevel.H:
                return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
              default:
                return void 0;
            }
          };
          _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {
            var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);
            if (typeof rsBlock == "undefined") {
              throw "bad rs block @ typeNumber:" + typeNumber + "/errorCorrectionLevel:" + errorCorrectionLevel;
            }
            var length = rsBlock.length / 3;
            var list = [];
            for (var i = 0; i < length; i += 1) {
              var count = rsBlock[i * 3 + 0];
              var totalCount = rsBlock[i * 3 + 1];
              var dataCount = rsBlock[i * 3 + 2];
              for (var j = 0; j < count; j += 1) {
                list.push(qrRSBlock(totalCount, dataCount));
              }
            }
            return list;
          };
          return _this;
        })();
        var qrBitBuffer = function() {
          var _buffer = [];
          var _length = 0;
          var _this = {};
          _this.getBuffer = function() {
            return _buffer;
          };
          _this.getAt = function(index) {
            var bufIndex = Math.floor(index / 8);
            return (_buffer[bufIndex] >>> 7 - index % 8 & 1) == 1;
          };
          _this.put = function(num, length) {
            for (var i = 0; i < length; i += 1) {
              _this.putBit((num >>> length - i - 1 & 1) == 1);
            }
          };
          _this.getLengthInBits = function() {
            return _length;
          };
          _this.putBit = function(bit) {
            var bufIndex = Math.floor(_length / 8);
            if (_buffer.length <= bufIndex) {
              _buffer.push(0);
            }
            if (bit) {
              _buffer[bufIndex] |= 128 >>> _length % 8;
            }
            _length += 1;
          };
          return _this;
        };
        var qrNumber = function(data) {
          var _mode = QRMode.MODE_NUMBER;
          var _data = data;
          var _this = {};
          _this.getMode = function() {
            return _mode;
          };
          _this.getLength = function(buffer) {
            return _data.length;
          };
          _this.write = function(buffer) {
            var data2 = _data;
            var i = 0;
            while (i + 2 < data2.length) {
              buffer.put(strToNum(data2.substring(i, i + 3)), 10);
              i += 3;
            }
            if (i < data2.length) {
              if (data2.length - i == 1) {
                buffer.put(strToNum(data2.substring(i, i + 1)), 4);
              } else if (data2.length - i == 2) {
                buffer.put(strToNum(data2.substring(i, i + 2)), 7);
              }
            }
          };
          var strToNum = function(s) {
            var num = 0;
            for (var i = 0; i < s.length; i += 1) {
              num = num * 10 + chatToNum(s.charAt(i));
            }
            return num;
          };
          var chatToNum = function(c) {
            if ("0" <= c && c <= "9") {
              return c.charCodeAt(0) - "0".charCodeAt(0);
            }
            throw "illegal char :" + c;
          };
          return _this;
        };
        var qrAlphaNum = function(data) {
          var _mode = QRMode.MODE_ALPHA_NUM;
          var _data = data;
          var _this = {};
          _this.getMode = function() {
            return _mode;
          };
          _this.getLength = function(buffer) {
            return _data.length;
          };
          _this.write = function(buffer) {
            var s = _data;
            var i = 0;
            while (i + 1 < s.length) {
              buffer.put(
                getCode(s.charAt(i)) * 45 + getCode(s.charAt(i + 1)),
                11
              );
              i += 2;
            }
            if (i < s.length) {
              buffer.put(getCode(s.charAt(i)), 6);
            }
          };
          var getCode = function(c) {
            if ("0" <= c && c <= "9") {
              return c.charCodeAt(0) - "0".charCodeAt(0);
            } else if ("A" <= c && c <= "Z") {
              return c.charCodeAt(0) - "A".charCodeAt(0) + 10;
            } else {
              switch (c) {
                case " ":
                  return 36;
                case "$":
                  return 37;
                case "%":
                  return 38;
                case "*":
                  return 39;
                case "+":
                  return 40;
                case "-":
                  return 41;
                case ".":
                  return 42;
                case "/":
                  return 43;
                case ":":
                  return 44;
                default:
                  throw "illegal char :" + c;
              }
            }
          };
          return _this;
        };
        var qr8BitByte = function(data) {
          var _mode = QRMode.MODE_8BIT_BYTE;
          var _data = data;
          var _bytes = qrcode3.stringToBytes(data);
          var _this = {};
          _this.getMode = function() {
            return _mode;
          };
          _this.getLength = function(buffer) {
            return _bytes.length;
          };
          _this.write = function(buffer) {
            for (var i = 0; i < _bytes.length; i += 1) {
              buffer.put(_bytes[i], 8);
            }
          };
          return _this;
        };
        var qrKanji = function(data) {
          var _mode = QRMode.MODE_KANJI;
          var _data = data;
          var stringToBytes = qrcode3.stringToBytesFuncs["SJIS"];
          if (!stringToBytes) {
            throw "sjis not supported.";
          }
          !(function(c, code) {
            var test = stringToBytes(c);
            if (test.length != 2 || (test[0] << 8 | test[1]) != code) {
              throw "sjis not supported.";
            }
          })("\u53CB", 38726);
          var _bytes = stringToBytes(data);
          var _this = {};
          _this.getMode = function() {
            return _mode;
          };
          _this.getLength = function(buffer) {
            return ~~(_bytes.length / 2);
          };
          _this.write = function(buffer) {
            var data2 = _bytes;
            var i = 0;
            while (i + 1 < data2.length) {
              var c = (255 & data2[i]) << 8 | 255 & data2[i + 1];
              if (33088 <= c && c <= 40956) {
                c -= 33088;
              } else if (57408 <= c && c <= 60351) {
                c -= 49472;
              } else {
                throw "illegal char at " + (i + 1) + "/" + c;
              }
              c = (c >>> 8 & 255) * 192 + (c & 255);
              buffer.put(c, 13);
              i += 2;
            }
            if (i < data2.length) {
              throw "illegal char at " + (i + 1);
            }
          };
          return _this;
        };
        var byteArrayOutputStream = function() {
          var _bytes = [];
          var _this = {};
          _this.writeByte = function(b) {
            _bytes.push(b & 255);
          };
          _this.writeShort = function(i) {
            _this.writeByte(i);
            _this.writeByte(i >>> 8);
          };
          _this.writeBytes = function(b, off, len) {
            off = off || 0;
            len = len || b.length;
            for (var i = 0; i < len; i += 1) {
              _this.writeByte(b[i + off]);
            }
          };
          _this.writeString = function(s) {
            for (var i = 0; i < s.length; i += 1) {
              _this.writeByte(s.charCodeAt(i));
            }
          };
          _this.toByteArray = function() {
            return _bytes;
          };
          _this.toString = function() {
            var s = "";
            s += "[";
            for (var i = 0; i < _bytes.length; i += 1) {
              if (i > 0) {
                s += ",";
              }
              s += _bytes[i];
            }
            s += "]";
            return s;
          };
          return _this;
        };
        var base64EncodeOutputStream = function() {
          var _buffer = 0;
          var _buflen = 0;
          var _length = 0;
          var _base64 = "";
          var _this = {};
          var writeEncoded = function(b) {
            _base64 += String.fromCharCode(encode(b & 63));
          };
          var encode = function(n) {
            if (n < 0) {
            } else if (n < 26) {
              return 65 + n;
            } else if (n < 52) {
              return 97 + (n - 26);
            } else if (n < 62) {
              return 48 + (n - 52);
            } else if (n == 62) {
              return 43;
            } else if (n == 63) {
              return 47;
            }
            throw "n:" + n;
          };
          _this.writeByte = function(n) {
            _buffer = _buffer << 8 | n & 255;
            _buflen += 8;
            _length += 1;
            while (_buflen >= 6) {
              writeEncoded(_buffer >>> _buflen - 6);
              _buflen -= 6;
            }
          };
          _this.flush = function() {
            if (_buflen > 0) {
              writeEncoded(_buffer << 6 - _buflen);
              _buffer = 0;
              _buflen = 0;
            }
            if (_length % 3 != 0) {
              var padlen = 3 - _length % 3;
              for (var i = 0; i < padlen; i += 1) {
                _base64 += "=";
              }
            }
          };
          _this.toString = function() {
            return _base64;
          };
          return _this;
        };
        var base64DecodeInputStream = function(str) {
          var _str = str;
          var _pos = 0;
          var _buffer = 0;
          var _buflen = 0;
          var _this = {};
          _this.read = function() {
            while (_buflen < 8) {
              if (_pos >= _str.length) {
                if (_buflen == 0) {
                  return -1;
                }
                throw "unexpected end of file./" + _buflen;
              }
              var c = _str.charAt(_pos);
              _pos += 1;
              if (c == "=") {
                _buflen = 0;
                return -1;
              } else if (c.match(/^\s$/)) {
                continue;
              }
              _buffer = _buffer << 6 | decode(c.charCodeAt(0));
              _buflen += 6;
            }
            var n = _buffer >>> _buflen - 8 & 255;
            _buflen -= 8;
            return n;
          };
          var decode = function(c) {
            if (65 <= c && c <= 90) {
              return c - 65;
            } else if (97 <= c && c <= 122) {
              return c - 97 + 26;
            } else if (48 <= c && c <= 57) {
              return c - 48 + 52;
            } else if (c == 43) {
              return 62;
            } else if (c == 47) {
              return 63;
            } else {
              throw "c:" + c;
            }
          };
          return _this;
        };
        var gifImage = function(width, height) {
          var _width = width;
          var _height = height;
          var _data = new Array(width * height);
          var _this = {};
          _this.setPixel = function(x, y, pixel) {
            _data[y * _width + x] = pixel;
          };
          _this.write = function(out) {
            out.writeString("GIF87a");
            out.writeShort(_width);
            out.writeShort(_height);
            out.writeByte(128);
            out.writeByte(0);
            out.writeByte(0);
            out.writeByte(0);
            out.writeByte(0);
            out.writeByte(0);
            out.writeByte(255);
            out.writeByte(255);
            out.writeByte(255);
            out.writeString(",");
            out.writeShort(0);
            out.writeShort(0);
            out.writeShort(_width);
            out.writeShort(_height);
            out.writeByte(0);
            var lzwMinCodeSize = 2;
            var raster = getLZWRaster(lzwMinCodeSize);
            out.writeByte(lzwMinCodeSize);
            var offset = 0;
            while (raster.length - offset > 255) {
              out.writeByte(255);
              out.writeBytes(raster, offset, 255);
              offset += 255;
            }
            out.writeByte(raster.length - offset);
            out.writeBytes(raster, offset, raster.length - offset);
            out.writeByte(0);
            out.writeString(";");
          };
          var bitOutputStream = function(out) {
            var _out = out;
            var _bitLength = 0;
            var _bitBuffer = 0;
            var _this2 = {};
            _this2.write = function(data, length) {
              if (data >>> length != 0) {
                throw "length over";
              }
              while (_bitLength + length >= 8) {
                _out.writeByte(255 & (data << _bitLength | _bitBuffer));
                length -= 8 - _bitLength;
                data >>>= 8 - _bitLength;
                _bitBuffer = 0;
                _bitLength = 0;
              }
              _bitBuffer = data << _bitLength | _bitBuffer;
              _bitLength = _bitLength + length;
            };
            _this2.flush = function() {
              if (_bitLength > 0) {
                _out.writeByte(_bitBuffer);
              }
            };
            return _this2;
          };
          var getLZWRaster = function(lzwMinCodeSize) {
            var clearCode = 1 << lzwMinCodeSize;
            var endCode = (1 << lzwMinCodeSize) + 1;
            var bitLength = lzwMinCodeSize + 1;
            var table = lzwTable();
            for (var i = 0; i < clearCode; i += 1) {
              table.add(String.fromCharCode(i));
            }
            table.add(String.fromCharCode(clearCode));
            table.add(String.fromCharCode(endCode));
            var byteOut = byteArrayOutputStream();
            var bitOut = bitOutputStream(byteOut);
            bitOut.write(clearCode, bitLength);
            var dataIndex = 0;
            var s = String.fromCharCode(_data[dataIndex]);
            dataIndex += 1;
            while (dataIndex < _data.length) {
              var c = String.fromCharCode(_data[dataIndex]);
              dataIndex += 1;
              if (table.contains(s + c)) {
                s = s + c;
              } else {
                bitOut.write(table.indexOf(s), bitLength);
                if (table.size() < 4095) {
                  if (table.size() == 1 << bitLength) {
                    bitLength += 1;
                  }
                  table.add(s + c);
                }
                s = c;
              }
            }
            bitOut.write(table.indexOf(s), bitLength);
            bitOut.write(endCode, bitLength);
            bitOut.flush();
            return byteOut.toByteArray();
          };
          var lzwTable = function() {
            var _map = {};
            var _size = 0;
            var _this2 = {};
            _this2.add = function(key) {
              if (_this2.contains(key)) {
                throw "dup key:" + key;
              }
              _map[key] = _size;
              _size += 1;
            };
            _this2.size = function() {
              return _size;
            };
            _this2.indexOf = function(key) {
              return _map[key];
            };
            _this2.contains = function(key) {
              return typeof _map[key] != "undefined";
            };
            return _this2;
          };
          return _this;
        };
        var createDataURL = function(width, height, getPixel) {
          var gif = gifImage(width, height);
          for (var y = 0; y < height; y += 1) {
            for (var x = 0; x < width; x += 1) {
              gif.setPixel(x, y, getPixel(x, y));
            }
          }
          var b = byteArrayOutputStream();
          gif.write(b);
          var base64 = base64EncodeOutputStream();
          var bytes = b.toByteArray();
          for (var i = 0; i < bytes.length; i += 1) {
            base64.writeByte(bytes[i]);
          }
          base64.flush();
          return "data:image/gif;base64," + base64;
        };
        return qrcode3;
      })();
      !(function() {
        qrcode2.stringToBytesFuncs["UTF-8"] = function(s) {
          function toUTF8Array(str) {
            var utf8 = [];
            for (var i = 0; i < str.length; i++) {
              var charcode = str.charCodeAt(i);
              if (charcode < 128) utf8.push(charcode);
              else if (charcode < 2048) {
                utf8.push(
                  192 | charcode >> 6,
                  128 | charcode & 63
                );
              } else if (charcode < 55296 || charcode >= 57344) {
                utf8.push(
                  224 | charcode >> 12,
                  128 | charcode >> 6 & 63,
                  128 | charcode & 63
                );
              } else {
                i++;
                charcode = 65536 + ((charcode & 1023) << 10 | str.charCodeAt(i) & 1023);
                utf8.push(
                  240 | charcode >> 18,
                  128 | charcode >> 12 & 63,
                  128 | charcode >> 6 & 63,
                  128 | charcode & 63
                );
              }
            }
            return utf8;
          }
          return toUTF8Array(s);
        };
      })();
      (function(factory) {
        if (typeof define === "function" && define.amd) {
          define([], factory);
        } else if (typeof exports === "object") {
          module.exports = factory();
        }
      })(function() {
        return qrcode2;
      });
    }
  });

  // src/shared/util.js
  var TAU = Math.PI * 2;
  var clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  var lerp = (a, b, t) => a + (b - a) * t;
  var rand = (a, b) => b === void 0 ? Math.random() * (a === void 0 ? 1 : a) : a + Math.random() * (b - a);
  var pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }
  var sign = (v) => v > 0 ? 1 : v < 0 ? -1 : 0;
  function mulberry(seed) {
    let a = seed >>> 0;
    return function() {
      a = a + 1831565813 >>> 0;
      let t = a;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var ease = {
    lin: (t) => t,
    out: (t) => 1 - Math.pow(1 - t, 3),
    in: (t) => t * t * t,
    io: (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    back: (t) => {
      const c = 1.70158;
      return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
    },
    bounce: (t) => {
      const n = 7.5625, d = 2.75;
      if (t < 1 / d) return n * t * t;
      if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
      if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
      return n * (t -= 2.625 / d) * t + 0.984375;
    },
    elastic: (t) => t === 0 || t === 1 ? t : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (TAU / 3)) + 1
  };
  var COLORS = ["#45C4F9", "#FF5D73", "#2EE6A6", "#FFD23F", "#B388FF", "#FF9F1C", "#FF8FD8", "#B8F53B"];
  var INK = "#17153B";
  var PLUM = "#2E236C";
  var LILAC = "#433D8B";
  var SUN = "#FFD23F";
  var CREAM = "#FFF7E6";
  var ORD = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th", "13th", "14th", "15th", "16th"];
  function hexRgb(h) {
    const n = parseInt(h.slice(1), 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  }
  function rgba(h, a) {
    const c = hexRgb(h);
    return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")";
  }
  function shade(h, f) {
    const c = hexRgb(h);
    const t = f < 0 ? 0 : 255, k = Math.abs(f);
    return "rgb(" + Math.round(c[0] + (t - c[0]) * k) + "," + Math.round(c[1] + (t - c[1]) * k) + "," + Math.round(c[2] + (t - c[2]) * k) + ")";
  }
  function fmtTime(s) {
    const m = Math.floor(s / 60), r = s - m * 60;
    return (m ? m + ":" : "") + (m ? r.toFixed(2).padStart(5, "0") : r.toFixed(2));
  }
  var log = (kind, data, key) => {
    try {
      window.hbLog && window.hbLog(kind, data, key);
    } catch (e) {
    }
  };
  var QUAD = ["#FF5D73", "#45C4F9", "#FFD23F", "#2EE6A6"];
  var IS_PC = typeof location !== "undefined" && /[?&]app=pc/.test(location.search);

  // src/screen/gfx.js
  var W = 1920;
  var H = 1080;
  var FONT = 'Fredoka, "Segoe UI", "LG Smart UI", system-ui, sans-serif';
  var canvas = null;
  var g = null;
  var q = 1;
  var sc = 1;
  var ox = 0;
  var oy = 0;
  var bw = 0;
  var bh = 0;
  var DPR_CAP = 1.5;
  function initGfx(el) {
    canvas = el;
    g = el.getContext("2d", { alpha: false }) || el.getContext("2d");
    resize();
    window.addEventListener("resize", resize);
  }
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
    bw = Math.max(320, Math.round(window.innerWidth * dpr * q));
    bh = Math.max(180, Math.round(window.innerHeight * dpr * q));
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }
    sc = Math.min(bw / W, bh / H);
    ox = (bw - W * sc) / 2;
    oy = (bh - H * sc) / 2;
  }
  function setQuality(v) {
    v = clamp(v, 0.4, 1);
    if (v !== q) {
      q = v;
      resize();
    }
  }
  var getQuality = () => q;
  var backing = () => ({ bw, bh, sc, q });
  function frameBegin() {
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (ox > 0.5 || oy > 0.5) {
      g.fillStyle = "#0c0b22";
      g.fillRect(0, 0, bw, bh);
    }
    g.save();
    g.setTransform(sc, 0, 0, sc, ox, oy);
    g.beginPath();
    g.rect(0, 0, W, H);
    g.clip();
  }
  function frameEnd() {
    g.restore();
  }
  function toLogical(cx, cy) {
    const r = canvas.getBoundingClientRect();
    const x = (cx - r.left) / r.width * bw, y = (cy - r.top) / r.height * bh;
    return { x: (x - ox) / sc, y: (y - oy) / sc };
  }
  function font(c, size, weight) {
    c.font = (weight || 700) + " " + Math.max(6, Math.round(size)) + "px " + FONT;
  }
  function text(c, str, x, y, size, color, align, weight, baseline) {
    font(c, size, weight);
    c.fillStyle = color || "#fff";
    c.textAlign = align || "center";
    c.textBaseline = baseline || "middle";
    c.fillText(str, x, y);
  }
  function textW(c, str, size, weight) {
    font(c, size, weight);
    return c.measureText(str).width;
  }
  function textFit(c, str, x, y, maxW, size, color, align, weight) {
    font(c, size, weight);
    const w = c.measureText(str).width;
    if (w > maxW) size = size * maxW / w;
    text(c, str, x, y, size, color, align, weight);
  }
  function outlineText(c, str, x, y, size, fill, stroke, lw, align, weight) {
    font(c, size, weight);
    c.textAlign = align || "center";
    c.textBaseline = "middle";
    c.lineJoin = "round";
    c.lineWidth = lw || size * 0.18;
    c.strokeStyle = stroke;
    c.strokeText(str, x, y);
    c.fillStyle = fill;
    c.fillText(str, x, y);
  }
  function wrapText(c, str, x, y, maxW, size, lh, color, align, weight) {
    font(c, size, weight);
    c.fillStyle = color || "#fff";
    c.textAlign = align || "left";
    c.textBaseline = "middle";
    const words = String(str).split(" ");
    let ln = "", yy = y, n = 0;
    for (let i = 0; i < words.length; i++) {
      const t = ln ? ln + " " + words[i] : words[i];
      if (c.measureText(t).width > maxW && ln) {
        c.fillText(ln, x, yy);
        ln = words[i];
        yy += lh;
        n++;
      } else ln = t;
    }
    if (ln) {
      c.fillText(ln, x, yy);
      n++;
    }
    return n;
  }
  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2)));
  }
  function fillRR(c, x, y, w, h, r, color) {
    c.fillStyle = color;
    rr(c, x, y, w, h, r);
    c.fill();
  }
  function strokeRR(c, x, y, w, h, r, color, lw) {
    c.strokeStyle = color;
    c.lineWidth = lw || 4;
    rr(c, x, y, w, h, r);
    c.stroke();
  }
  function circle(c, x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, Math.max(0, r), 0, TAU);
    c.fill();
  }
  function ring(c, x, y, r, color, lw) {
    c.strokeStyle = color;
    c.lineWidth = lw || 4;
    c.beginPath();
    c.arc(x, y, Math.max(0, r), 0, TAU);
    c.stroke();
  }
  function oval(c, x, y, rx, ry, color, rot) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot || 0, 0, TAU);
    c.fill();
  }
  function line(c, x1, y1, x2, y2, color, lw, cap) {
    c.strokeStyle = color;
    c.lineWidth = lw || 4;
    c.lineCap = cap || "round";
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
  }
  function poly(c, pts, color) {
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.closePath();
    c.fill();
  }
  function vgrad(c, y0, y1, stops) {
    const gr = c.createLinearGradient(0, y0, 0, y1);
    for (let i = 0; i < stops.length; i += 2) gr.addColorStop(stops[i], stops[i + 1]);
    return gr;
  }
  function star(c, x, y, r, color, n, inner) {
    n = n || 5;
    inner = inner || 0.45;
    c.fillStyle = color;
    c.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const a = -Math.PI / 2 + i * Math.PI / n, rad = i % 2 ? r * inner : r;
      c.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
    }
    c.closePath();
    c.fill();
  }
  var cache = {};
  function sprite(key, w, h, draw) {
    let s = cache[key];
    if (!s) {
      s = document.createElement("canvas");
      s.width = Math.max(1, Math.ceil(w));
      s.height = Math.max(1, Math.ceil(h));
      draw(s.getContext("2d"), s.width, s.height);
      cache[key] = s;
    }
    return s;
  }
  function dropSprites(prefix) {
    for (const k in cache) if (k.indexOf(prefix) === 0) delete cache[k];
  }
  function softShadow(c, x, y, w, h, alpha) {
    const s = sprite("softshadow", 128, 128, (k) => {
      k.shadowColor = "rgba(0,0,0,1)";
      k.shadowBlur = 24;
      k.fillStyle = "#000";
      k.beginPath();
      k.roundRect(32, 32, 64, 64, 18);
      k.fill();
    });
    c.globalAlpha = alpha == null ? 0.35 : alpha;
    c.drawImage(s, x - w * 0.25, y - h * 0.25 + 10, w * 1.5, h * 1.5);
    c.globalAlpha = 1;
  }
  function panel(c, x, y, w, h, r, color, shadowA) {
    softShadow(c, x, y, w, h, shadowA);
    fillRR(c, x, y, w, h, r, color);
  }
  var Particles = class {
    constructor(max) {
      this.p = [];
      this.max = max || 260;
    }
    emit(o) {
      if (this.p.length >= this.max) this.p.shift();
      this.p.push({ x: o.x, y: o.y, vx: o.vx || 0, vy: o.vy || 0, g: o.g || 0, life: o.life || 1, max: o.life || 1, size: o.size || 8, color: o.color || "#fff", shape: o.shape || "c", drag: o.drag == null ? 1 : o.drag, rot: o.rot || 0, vr: o.vr || 0, grow: o.grow || 0 });
    }
    burst(x, y, n, o) {
      o = o || {};
      for (let i = 0; i < n; i++) {
        const a = (o.a0 == null ? 0 : o.a0) + Math.random() * (o.spread == null ? TAU : o.spread), sp = (o.speed || 300) * (0.4 + Math.random() * 0.8);
        this.emit({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: o.g == null ? 500 : o.g, life: (o.life || 0.8) * (0.6 + Math.random() * 0.7), size: (o.size || 9) * (0.6 + Math.random() * 0.8), color: o.colors ? o.colors[i % o.colors.length] : o.color || "#fff", shape: o.shape || "c", drag: o.drag == null ? 0.98 : o.drag, rot: Math.random() * TAU, vr: (Math.random() - 0.5) * 12 });
      }
    }
    update(dt) {
      const p = this.p;
      for (let i = p.length - 1; i >= 0; i--) {
        const a = p[i];
        a.life -= dt;
        if (a.life <= 0) {
          p.splice(i, 1);
          continue;
        }
        a.vy += a.g * dt;
        a.vx *= a.drag;
        a.vy *= a.drag;
        a.x += a.vx * dt;
        a.y += a.vy * dt;
        a.rot += a.vr * dt;
        a.size += a.grow * dt;
      }
    }
    draw(c) {
      const p = this.p;
      for (let i = 0; i < p.length; i++) {
        const a = p[i], t = a.life / a.max;
        c.globalAlpha = t < 0.3 ? t / 0.3 : 1;
        c.fillStyle = a.color;
        if (a.shape === "s") {
          c.save();
          c.translate(a.x, a.y);
          c.rotate(a.rot);
          c.fillRect(-a.size / 2, -a.size * 0.3, a.size, a.size * 0.6);
          c.restore();
        } else if (a.shape === "star") {
          star(c, a.x, a.y, a.size, a.color);
        } else {
          c.beginPath();
          c.arc(a.x, a.y, Math.max(0.5, a.size / 2), 0, TAU);
          c.fill();
        }
      }
      c.globalAlpha = 1;
    }
  };
  var CONFETTI = ["#45C4F9", "#FF5D73", "#2EE6A6", "#FFD23F", "#B388FF", "#FF9F1C"];
  var tweens = [];
  function updateTweens(dt) {
    for (let i = tweens.length - 1; i >= 0; i--) {
      const t = tweens[i];
      t.t += dt;
      if (t.t < 0) continue;
      const k = t.dur <= 0 ? 1 : Math.min(1, t.t / t.dur), e = t.ez(k);
      for (const p in t.to) t.o[p] = t.from[p] + (t.to[p] - t.from[p]) * e;
      if (k >= 1) {
        tweens.splice(i, 1);
        if (t.done) t.done();
      }
    }
  }
  var shakeAmt = 0;
  function shake(a) {
    shakeAmt = Math.max(shakeAmt, a);
  }
  function pill(c, label, x, y, size, bg, fg, padX) {
    const w = textW(c, label, size, 700) + (padX || size) * 2, h = size * 1.7;
    fillRR(c, x - w / 2, y - h / 2, w, h, h / 2, bg);
    text(c, label, x, y + size * 0.04, size, fg, "center", 700);
    return w;
  }
  function dimScreen(c, a) {
    c.fillStyle = "rgba(12,10,34," + a + ")";
    c.fillRect(0, 0, W, H);
  }

  // src/screen/audio.js
  var ac = null;
  var master = null;
  var sfxBus = null;
  var musBus = null;
  var noiseBuf = null;
  function initAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = new AC();
      master = ac.createGain();
      master.gain.value = 0.85;
      master.connect(ac.destination);
      sfxBus = ac.createGain();
      sfxBus.gain.value = 0.9;
      sfxBus.connect(master);
      musBus = ac.createGain();
      musBus.gain.value = 0.42;
      musBus.connect(master);
    } catch (e) {
      ac = null;
    }
  }
  function unlockAudio() {
    if (ac && ac.state === "suspended") {
      try {
        ac.resume();
      } catch (e) {
      }
    }
  }
  var audioLocked = () => !ac || ac.state !== "running";
  function getNoise() {
    if (!noiseBuf) {
      const n = Math.floor(ac.sampleRate);
      noiseBuf = ac.createBuffer(1, n, ac.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    }
    return noiseBuf;
  }
  function tone(o) {
    if (audioLocked()) return;
    try {
      const t = o.at != null ? o.at : ac.currentTime + (o.delay || 0), dur = o.dur || 0.15;
      const osc = ac.createOscillator(), gn = ac.createGain();
      osc.type = o.type || "sine";
      osc.frequency.setValueAtTime(o.f, t);
      if (o.f2) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.f2), t + dur);
      const v = o.vol == null ? 0.25 : o.vol, a = o.attack == null ? 6e-3 : o.attack;
      gn.gain.setValueAtTime(1e-4, t);
      gn.gain.linearRampToValueAtTime(v, t + a);
      gn.gain.exponentialRampToValueAtTime(1e-4, t + dur);
      osc.connect(gn);
      gn.connect(o.bus || sfxBus);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    } catch (e) {
    }
  }
  function noise(o) {
    if (audioLocked()) return;
    try {
      const t = o.at != null ? o.at : ac.currentTime + (o.delay || 0), dur = o.dur || 0.2;
      const src = ac.createBufferSource();
      src.buffer = getNoise();
      src.loop = true;
      const f = ac.createBiquadFilter();
      f.type = o.type || "lowpass";
      f.frequency.setValueAtTime(o.f || 2e3, t);
      if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
      f.Q.value = o.q || 0.7;
      const gn = ac.createGain(), v = o.vol == null ? 0.25 : o.vol;
      gn.gain.setValueAtTime(1e-4, t);
      gn.gain.linearRampToValueAtTime(v, t + (o.attack || 5e-3));
      gn.gain.exponentialRampToValueAtTime(1e-4, t + dur);
      src.connect(f);
      f.connect(gn);
      gn.connect(o.bus || sfxBus);
      src.start(t);
      src.stop(t + dur + 0.03);
    } catch (e) {
    }
  }
  var seq = (notes, step, o) => notes.forEach((f, i) => tone(Object.assign({ f, delay: i * step }, o)));
  var sfx = {
    move() {
      tone({ f: 660, f2: 880, dur: 0.06, type: "triangle", vol: 0.12 });
    },
    ok() {
      seq([520, 780], 0.07, { dur: 0.12, type: "triangle", vol: 0.2 });
    },
    back() {
      tone({ f: 420, f2: 260, dur: 0.12, type: "triangle", vol: 0.18 });
    },
    deny() {
      tone({ f: 170, dur: 0.14, type: "square", vol: 0.07 });
    },
    join() {
      seq([523, 659, 784], 0.07, { dur: 0.13, type: "triangle", vol: 0.2 });
    },
    leave() {
      seq([523, 392], 0.09, { dur: 0.15, type: "triangle", vol: 0.15 });
    },
    count(n) {
      if (n > 0) tone({ f: 520, dur: 0.13, type: "square", vol: 0.11 });
      else tone({ f: 1040, dur: 0.5, type: "square", vol: 0.13 });
    },
    win() {
      seq([523, 659, 784, 1047, 784, 1047], 0.11, { dur: 0.17, type: "triangle", vol: 0.22 });
    },
    lose() {
      seq([392, 330, 262], 0.16, { dur: 0.24, type: "triangle", vol: 0.18 });
    },
    pop() {
      tone({ f: 900, f2: 200, dur: 0.09, vol: 0.3 });
      noise({ dur: 0.05, f: 4e3, vol: 0.15, type: "highpass" });
    },
    hit() {
      noise({ dur: 0.12, f: 900, f2: 200, vol: 0.4 });
      tone({ f: 140, f2: 60, dur: 0.14, vol: 0.35 });
    },
    thud() {
      tone({ f: 110, f2: 45, dur: 0.2, vol: 0.4 });
    },
    whoosh() {
      noise({ dur: 0.25, f: 600, f2: 3200, vol: 0.18, type: "bandpass", q: 1.2 });
    },
    coin() {
      tone({ f: 988, dur: 0.07, type: "square", vol: 0.1 });
      tone({ f: 1319, dur: 0.18, type: "square", vol: 0.1, delay: 0.07 });
    },
    boost() {
      noise({ dur: 0.5, f: 500, f2: 4e3, vol: 0.2, type: "bandpass", q: 0.8 });
      tone({ f: 220, f2: 660, dur: 0.4, type: "sawtooth", vol: 0.07 });
    },
    crash() {
      noise({ dur: 0.4, f: 2500, f2: 150, vol: 0.45 });
      tone({ f: 90, f2: 40, dur: 0.35, type: "square", vol: 0.18 });
    },
    zap() {
      tone({ f: 1400, f2: 200, dur: 0.2, type: "sawtooth", vol: 0.13 });
    },
    splat() {
      noise({ dur: 0.18, f: 500, f2: 120, vol: 0.35 });
    },
    tick() {
      tone({ f: 1200, dur: 0.03, type: "square", vol: 0.06 });
    },
    roll() {
      noise({ dur: 1.1, f: 240, f2: 420, vol: 0.16 });
    },
    strike() {
      for (let i = 0; i < 6; i++) noise({ dur: 0.09, f: 1800 + Math.random() * 1500, vol: 0.3, type: "bandpass", q: 2, delay: i * 0.035 });
    },
    cheer() {
      noise({ dur: 1.3, f: 1200, f2: 2400, vol: 0.11, type: "bandpass", q: 0.5, attack: 0.3 });
    },
    swing() {
      noise({ dur: 0.18, f: 900, f2: 2800, vol: 0.16, type: "bandpass", q: 1.5 });
    },
    bounce() {
      tone({ f: 300, f2: 520, dur: 0.08, vol: 0.25 });
    },
    buzz() {
      tone({ f: 110, dur: 0.3, type: "sawtooth", vol: 0.12 });
    },
    note(i) {
      tone({ f: [330, 415, 494, 659][i % 4], dur: 0.32, type: "triangle", vol: 0.25 });
    },
    drift() {
      noise({ dur: 0.12, f: 2400, vol: 0.06, type: "bandpass", q: 3 });
    },
    splash() {
      noise({ dur: 0.35, f: 3e3, f2: 600, vol: 0.25 });
    },
    whistle() {
      tone({ f: 2100, f2: 2300, dur: 0.35, type: "square", vol: 0.06 });
    }
  };
  function makeEngine() {
    if (!ac) return { set() {
    }, stop() {
    } };
    let osc = null, osc2 = null, gn = null;
    const ensure = () => {
      if (osc || audioLocked()) return;
      try {
        osc = ac.createOscillator();
        osc2 = ac.createOscillator();
        gn = ac.createGain();
        osc.type = "sawtooth";
        osc2.type = "square";
        gn.gain.value = 0;
        const lp = ac.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 700;
        osc.connect(lp);
        osc2.connect(lp);
        lp.connect(gn);
        gn.connect(sfxBus);
        osc.start();
        osc2.start();
      } catch (e) {
        osc = null;
      }
    };
    return {
      set(speed, on2) {
        ensure();
        if (!osc) return;
        const t = ac.currentTime, f = 55 + speed * 120;
        osc.frequency.setTargetAtTime(f, t, 0.05);
        osc2.frequency.setTargetAtTime(f * 0.5, t, 0.05);
        gn.gain.setTargetAtTime(on2 ? 0.035 + speed * 0.02 : 0, t, 0.08);
      },
      stop() {
        if (!osc) return;
        try {
          gn.gain.setTargetAtTime(0, ac.currentTime, 0.05);
          osc.stop(ac.currentTime + 0.3);
          osc2.stop(ac.currentTime + 0.3);
        } catch (e) {
        }
        osc = null;
      }
    };
  }
  var MAJOR = [0, 2, 4, 5, 7, 9, 11];
  var MINOR = [0, 2, 3, 5, 7, 8, 10];
  var SONGS = {
    menu: { bpm: 96, root: 60, scale: MAJOR, prog: [0, 5, 3, 4], feel: "bounce", seed: 11 },
    party: { bpm: 124, root: 55, scale: MAJOR, prog: [0, 3, 5, 4], feel: "pop", seed: 23 },
    race: { bpm: 150, root: 57, scale: MINOR, prog: [0, 5, 2, 6], feel: "drive", seed: 37 },
    sport: { bpm: 112, root: 53, scale: MAJOR, prog: [0, 4, 5, 3], feel: "bounce", seed: 41 }
  };
  var hz = (n) => 440 * Math.pow(2, (n - 69) / 12);
  var deg = (song, d) => song.root + song.scale[(d % 7 + 7) % 7] + 12 * Math.floor(d / 7);
  function buildSong(name) {
    const s = Object.assign({}, SONGS[name]);
    const R = mulberry(s.seed);
    const motif = () => {
      const m = [];
      let o = [0, 2, 4][Math.floor(R() * 3)] + 7;
      for (let i = 0; i < 8; i++) {
        if (i && R() < 0.27) {
          m.push(null);
          continue;
        }
        o += Math.floor(R() * 5) - 2;
        if (o < 5) o += 2;
        if (o > 13) o -= 3;
        m.push(i === 0 || i === 4 ? [7, 9, 11, 14][Math.floor(R() * 3)] : o);
      }
      m[7] = R() < 0.5 ? null : m[7];
      return m;
    };
    const A = motif(), B = motif(), C = motif();
    C[6] = 9;
    C[7] = null;
    s.bars = [A, A, B, A, A, A, B, C];
    s.stepDur = 60 / s.bpm / 4;
    s.len = 16 * 8;
    return s;
  }
  function playStep(s, step, t) {
    const bar = Math.floor(step / 16), st = step % 16, chord = s.prog[bar % 4], sd = s.stepDur;
    const drive = s.feel === "drive", pop = s.feel === "pop";
    if (st % 8 === 0 || drive && st % 4 === 0) tone({ at: t, f: 120, f2: 45, dur: 0.13, vol: 0.34, bus: musBus });
    if (st % 8 === 4) noise({ at: t, dur: 0.1, f: 1800, type: "bandpass", q: 0.8, vol: 0.16, bus: musBus });
    if (st % 2 === 0) noise({ at: t, dur: 0.03, f: 7e3, type: "highpass", vol: st % 4 === 2 ? 0.07 : 0.04, bus: musBus });
    const bassHits = drive ? [0, 2, 4, 6, 8, 10, 12, 14] : pop ? [0, 3, 6, 8, 11, 14] : [0, 6, 8, 14];
    if (bassHits.indexOf(st) >= 0) tone({ at: t, f: hz(deg(s, chord) - 24 + (st === 6 || st === 14 ? 7 : 0)), dur: sd * (drive ? 1.6 : 2.4), type: "triangle", vol: 0.24, bus: musBus });
    if (st % 2 === 0) {
      const k = [0, 2, 4, 2][st / 2 % 4];
      tone({ at: t, f: hz(deg(s, chord + k) - 12 + 12), dur: sd * 2.2, type: "sine", vol: 0.055, bus: musBus });
    }
    if (st === 0 || st === 8) for (let k = 0; k < 3; k++) tone({ at: t, f: hz(deg(s, chord + k * 2) - 12), dur: sd * 7, type: "sine", vol: 0.04, attack: 0.04, bus: musBus });
    if (st % 2 === 0) {
      const m = s.bars[bar][st / 2];
      if (m != null) tone({ at: t, f: hz(deg(s, chord + m - 7) + 12), dur: sd * 1.9, type: "triangle", vol: 0.12, bus: musBus });
    }
  }
  var mus = null;
  function schedule() {
    if (!mus || audioLocked()) return;
    if (mus.nextT < ac.currentTime) mus.nextT = ac.currentTime + 0.06;
    while (mus.nextT < ac.currentTime + 0.4) {
      playStep(mus.song, mus.step, mus.nextT);
      mus.step = (mus.step + 1) % mus.song.len;
      mus.nextT += mus.song.stepDur;
    }
  }
  function playMusic(name) {
    if (!ac || !SONGS[name]) return;
    if (mus && mus.name === name) return;
    stopMusic();
    mus = { name, song: buildSong(name), step: 0, nextT: 0, timer: setInterval(schedule, 100) };
  }
  function stopMusic() {
    if (mus) {
      clearInterval(mus.timer);
      mus = null;
    }
  }
  function duckMusic(on2) {
    if (musBus) {
      try {
        musBus.gain.setTargetAtTime(on2 ? 0.14 : 0.42, ac.currentTime, 0.2);
      } catch (e) {
      }
    }
  }

  // node_modules/peerjs-js-binarypack/dist/binarypack.mjs
  var $e8379818650e2442$export$93654d4f2d6cd524 = class {
    constructor() {
      this.encoder = new TextEncoder();
      this._pieces = [];
      this._parts = [];
    }
    append_buffer(data) {
      this.flush();
      this._parts.push(data);
    }
    append(data) {
      this._pieces.push(data);
    }
    flush() {
      if (this._pieces.length > 0) {
        const buf = new Uint8Array(this._pieces);
        this._parts.push(buf);
        this._pieces = [];
      }
    }
    toArrayBuffer() {
      const buffer = [];
      for (const part of this._parts) buffer.push(part);
      return $e8379818650e2442$var$concatArrayBuffers(buffer).buffer;
    }
  };
  function $e8379818650e2442$var$concatArrayBuffers(bufs) {
    let size = 0;
    for (const buf of bufs) size += buf.byteLength;
    const result = new Uint8Array(size);
    let offset = 0;
    for (const buf of bufs) {
      const view = new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
      result.set(view, offset);
      offset += buf.byteLength;
    }
    return result;
  }
  function $0cfd7828ad59115f$export$417857010dc9287f(data) {
    const unpacker = new $0cfd7828ad59115f$var$Unpacker(data);
    return unpacker.unpack();
  }
  function $0cfd7828ad59115f$export$2a703dbb0cb35339(data) {
    const packer = new $0cfd7828ad59115f$export$b9ec4b114aa40074();
    const res = packer.pack(data);
    if (res instanceof Promise) return res.then(() => packer.getBuffer());
    return packer.getBuffer();
  }
  var $0cfd7828ad59115f$var$Unpacker = class {
    constructor(data) {
      this.index = 0;
      this.dataBuffer = data;
      this.dataView = new Uint8Array(this.dataBuffer);
      this.length = this.dataBuffer.byteLength;
    }
    unpack() {
      const type = this.unpack_uint8();
      if (type < 128) return type;
      else if ((type ^ 224) < 32) return (type ^ 224) - 32;
      let size;
      if ((size = type ^ 160) <= 15) return this.unpack_raw(size);
      else if ((size = type ^ 176) <= 15) return this.unpack_string(size);
      else if ((size = type ^ 144) <= 15) return this.unpack_array(size);
      else if ((size = type ^ 128) <= 15) return this.unpack_map(size);
      switch (type) {
        case 192:
          return null;
        case 193:
          return void 0;
        case 194:
          return false;
        case 195:
          return true;
        case 202:
          return this.unpack_float();
        case 203:
          return this.unpack_double();
        case 204:
          return this.unpack_uint8();
        case 205:
          return this.unpack_uint16();
        case 206:
          return this.unpack_uint32();
        case 207:
          return this.unpack_uint64();
        case 208:
          return this.unpack_int8();
        case 209:
          return this.unpack_int16();
        case 210:
          return this.unpack_int32();
        case 211:
          return this.unpack_int64();
        case 212:
          return void 0;
        case 213:
          return void 0;
        case 214:
          return void 0;
        case 215:
          return void 0;
        case 216:
          size = this.unpack_uint16();
          return this.unpack_string(size);
        case 217:
          size = this.unpack_uint32();
          return this.unpack_string(size);
        case 218:
          size = this.unpack_uint16();
          return this.unpack_raw(size);
        case 219:
          size = this.unpack_uint32();
          return this.unpack_raw(size);
        case 220:
          size = this.unpack_uint16();
          return this.unpack_array(size);
        case 221:
          size = this.unpack_uint32();
          return this.unpack_array(size);
        case 222:
          size = this.unpack_uint16();
          return this.unpack_map(size);
        case 223:
          size = this.unpack_uint32();
          return this.unpack_map(size);
      }
    }
    unpack_uint8() {
      const byte = this.dataView[this.index] & 255;
      this.index++;
      return byte;
    }
    unpack_uint16() {
      const bytes = this.read(2);
      const uint16 = (bytes[0] & 255) * 256 + (bytes[1] & 255);
      this.index += 2;
      return uint16;
    }
    unpack_uint32() {
      const bytes = this.read(4);
      const uint32 = ((bytes[0] * 256 + bytes[1]) * 256 + bytes[2]) * 256 + bytes[3];
      this.index += 4;
      return uint32;
    }
    unpack_uint64() {
      const bytes = this.read(8);
      const uint64 = ((((((bytes[0] * 256 + bytes[1]) * 256 + bytes[2]) * 256 + bytes[3]) * 256 + bytes[4]) * 256 + bytes[5]) * 256 + bytes[6]) * 256 + bytes[7];
      this.index += 8;
      return uint64;
    }
    unpack_int8() {
      const uint8 = this.unpack_uint8();
      return uint8 < 128 ? uint8 : uint8 - 256;
    }
    unpack_int16() {
      const uint16 = this.unpack_uint16();
      return uint16 < 32768 ? uint16 : uint16 - 65536;
    }
    unpack_int32() {
      const uint32 = this.unpack_uint32();
      return uint32 < 2 ** 31 ? uint32 : uint32 - 2 ** 32;
    }
    unpack_int64() {
      const uint64 = this.unpack_uint64();
      return uint64 < 2 ** 63 ? uint64 : uint64 - 2 ** 64;
    }
    unpack_raw(size) {
      if (this.length < this.index + size) throw new Error("BinaryPackFailure: index is out of range ".concat(this.index, " ").concat(size, " ").concat(this.length));
      const buf = this.dataBuffer.slice(this.index, this.index + size);
      this.index += size;
      return buf;
    }
    unpack_string(size) {
      const bytes = this.read(size);
      let i = 0;
      let str = "";
      let c;
      let code;
      while (i < size) {
        c = bytes[i];
        if (c < 160) {
          code = c;
          i++;
        } else if ((c ^ 192) < 32) {
          code = (c & 31) << 6 | bytes[i + 1] & 63;
          i += 2;
        } else if ((c ^ 224) < 16) {
          code = (c & 15) << 12 | (bytes[i + 1] & 63) << 6 | bytes[i + 2] & 63;
          i += 3;
        } else {
          code = (c & 7) << 18 | (bytes[i + 1] & 63) << 12 | (bytes[i + 2] & 63) << 6 | bytes[i + 3] & 63;
          i += 4;
        }
        str += String.fromCodePoint(code);
      }
      this.index += size;
      return str;
    }
    unpack_array(size) {
      const objects = new Array(size);
      for (let i = 0; i < size; i++) objects[i] = this.unpack();
      return objects;
    }
    unpack_map(size) {
      const map = {};
      for (let i = 0; i < size; i++) {
        const key = this.unpack();
        map[key] = this.unpack();
      }
      return map;
    }
    unpack_float() {
      const uint32 = this.unpack_uint32();
      const sign2 = uint32 >> 31;
      const exp = (uint32 >> 23 & 255) - 127;
      const fraction = uint32 & 8388607 | 8388608;
      return (sign2 === 0 ? 1 : -1) * fraction * 2 ** (exp - 23);
    }
    unpack_double() {
      const h32 = this.unpack_uint32();
      const l32 = this.unpack_uint32();
      const sign2 = h32 >> 31;
      const exp = (h32 >> 20 & 2047) - 1023;
      const hfrac = h32 & 1048575 | 1048576;
      const frac = hfrac * 2 ** (exp - 20) + l32 * 2 ** (exp - 52);
      return (sign2 === 0 ? 1 : -1) * frac;
    }
    read(length) {
      const j = this.index;
      if (j + length <= this.length) return this.dataView.subarray(j, j + length);
      else throw new Error("BinaryPackFailure: read index out of range");
    }
  };
  var $0cfd7828ad59115f$export$b9ec4b114aa40074 = class {
    getBuffer() {
      return this._bufferBuilder.toArrayBuffer();
    }
    pack(value) {
      if (typeof value === "string") this.pack_string(value);
      else if (typeof value === "number") {
        if (Math.floor(value) === value) this.pack_integer(value);
        else this.pack_double(value);
      } else if (typeof value === "boolean") {
        if (value === true) this._bufferBuilder.append(195);
        else if (value === false) this._bufferBuilder.append(194);
      } else if (value === void 0) this._bufferBuilder.append(192);
      else if (typeof value === "object") {
        if (value === null) this._bufferBuilder.append(192);
        else {
          const constructor = value.constructor;
          if (value instanceof Array) {
            const res = this.pack_array(value);
            if (res instanceof Promise) return res.then(() => this._bufferBuilder.flush());
          } else if (value instanceof ArrayBuffer) this.pack_bin(new Uint8Array(value));
          else if ("BYTES_PER_ELEMENT" in value) {
            const v = value;
            this.pack_bin(new Uint8Array(v.buffer, v.byteOffset, v.byteLength));
          } else if (value instanceof Date) this.pack_string(value.toString());
          else if (value instanceof Blob) return value.arrayBuffer().then((buffer) => {
            this.pack_bin(new Uint8Array(buffer));
            this._bufferBuilder.flush();
          });
          else if (constructor == Object || constructor.toString().startsWith("class")) {
            const res = this.pack_object(value);
            if (res instanceof Promise) return res.then(() => this._bufferBuilder.flush());
          } else throw new Error('Type "'.concat(constructor.toString(), '" not yet supported'));
        }
      } else throw new Error('Type "'.concat(typeof value, '" not yet supported'));
      this._bufferBuilder.flush();
    }
    pack_bin(blob) {
      const length = blob.length;
      if (length <= 15) this.pack_uint8(160 + length);
      else if (length <= 65535) {
        this._bufferBuilder.append(218);
        this.pack_uint16(length);
      } else if (length <= 4294967295) {
        this._bufferBuilder.append(219);
        this.pack_uint32(length);
      } else throw new Error("Invalid length");
      this._bufferBuilder.append_buffer(blob);
    }
    pack_string(str) {
      const encoded = this._textEncoder.encode(str);
      const length = encoded.length;
      if (length <= 15) this.pack_uint8(176 + length);
      else if (length <= 65535) {
        this._bufferBuilder.append(216);
        this.pack_uint16(length);
      } else if (length <= 4294967295) {
        this._bufferBuilder.append(217);
        this.pack_uint32(length);
      } else throw new Error("Invalid length");
      this._bufferBuilder.append_buffer(encoded);
    }
    pack_array(ary) {
      const length = ary.length;
      if (length <= 15) this.pack_uint8(144 + length);
      else if (length <= 65535) {
        this._bufferBuilder.append(220);
        this.pack_uint16(length);
      } else if (length <= 4294967295) {
        this._bufferBuilder.append(221);
        this.pack_uint32(length);
      } else throw new Error("Invalid length");
      const packNext = (index) => {
        if (index < length) {
          const res = this.pack(ary[index]);
          if (res instanceof Promise) return res.then(() => packNext(index + 1));
          return packNext(index + 1);
        }
      };
      return packNext(0);
    }
    pack_integer(num) {
      if (num >= -32 && num <= 127) this._bufferBuilder.append(num & 255);
      else if (num >= 0 && num <= 255) {
        this._bufferBuilder.append(204);
        this.pack_uint8(num);
      } else if (num >= -128 && num <= 127) {
        this._bufferBuilder.append(208);
        this.pack_int8(num);
      } else if (num >= 0 && num <= 65535) {
        this._bufferBuilder.append(205);
        this.pack_uint16(num);
      } else if (num >= -32768 && num <= 32767) {
        this._bufferBuilder.append(209);
        this.pack_int16(num);
      } else if (num >= 0 && num <= 4294967295) {
        this._bufferBuilder.append(206);
        this.pack_uint32(num);
      } else if (num >= -2147483648 && num <= 2147483647) {
        this._bufferBuilder.append(210);
        this.pack_int32(num);
      } else if (num >= -9223372036854776e3 && num <= 9223372036854776e3) {
        this._bufferBuilder.append(211);
        this.pack_int64(num);
      } else if (num >= 0 && num <= 18446744073709552e3) {
        this._bufferBuilder.append(207);
        this.pack_uint64(num);
      } else throw new Error("Invalid integer");
    }
    pack_double(num) {
      let sign2 = 0;
      if (num < 0) {
        sign2 = 1;
        num = -num;
      }
      const exp = Math.floor(Math.log(num) / Math.LN2);
      const frac0 = num / 2 ** exp - 1;
      const frac1 = Math.floor(frac0 * 2 ** 52);
      const b32 = 2 ** 32;
      const h32 = sign2 << 31 | exp + 1023 << 20 | frac1 / b32 & 1048575;
      const l32 = frac1 % b32;
      this._bufferBuilder.append(203);
      this.pack_int32(h32);
      this.pack_int32(l32);
    }
    pack_object(obj) {
      const keys = Object.keys(obj);
      const length = keys.length;
      if (length <= 15) this.pack_uint8(128 + length);
      else if (length <= 65535) {
        this._bufferBuilder.append(222);
        this.pack_uint16(length);
      } else if (length <= 4294967295) {
        this._bufferBuilder.append(223);
        this.pack_uint32(length);
      } else throw new Error("Invalid length");
      const packNext = (index) => {
        if (index < keys.length) {
          const prop = keys[index];
          if (obj.hasOwnProperty(prop)) {
            this.pack(prop);
            const res = this.pack(obj[prop]);
            if (res instanceof Promise) return res.then(() => packNext(index + 1));
          }
          return packNext(index + 1);
        }
      };
      return packNext(0);
    }
    pack_uint8(num) {
      this._bufferBuilder.append(num);
    }
    pack_uint16(num) {
      this._bufferBuilder.append(num >> 8);
      this._bufferBuilder.append(num & 255);
    }
    pack_uint32(num) {
      const n = num & 4294967295;
      this._bufferBuilder.append((n & 4278190080) >>> 24);
      this._bufferBuilder.append((n & 16711680) >>> 16);
      this._bufferBuilder.append((n & 65280) >>> 8);
      this._bufferBuilder.append(n & 255);
    }
    pack_uint64(num) {
      const high = num / 2 ** 32;
      const low = num % 2 ** 32;
      this._bufferBuilder.append((high & 4278190080) >>> 24);
      this._bufferBuilder.append((high & 16711680) >>> 16);
      this._bufferBuilder.append((high & 65280) >>> 8);
      this._bufferBuilder.append(high & 255);
      this._bufferBuilder.append((low & 4278190080) >>> 24);
      this._bufferBuilder.append((low & 16711680) >>> 16);
      this._bufferBuilder.append((low & 65280) >>> 8);
      this._bufferBuilder.append(low & 255);
    }
    pack_int8(num) {
      this._bufferBuilder.append(num & 255);
    }
    pack_int16(num) {
      this._bufferBuilder.append((num & 65280) >> 8);
      this._bufferBuilder.append(num & 255);
    }
    pack_int32(num) {
      this._bufferBuilder.append(num >>> 24 & 255);
      this._bufferBuilder.append((num & 16711680) >>> 16);
      this._bufferBuilder.append((num & 65280) >>> 8);
      this._bufferBuilder.append(num & 255);
    }
    pack_int64(num) {
      const high = Math.floor(num / 2 ** 32);
      const low = num % 2 ** 32;
      this._bufferBuilder.append((high & 4278190080) >>> 24);
      this._bufferBuilder.append((high & 16711680) >>> 16);
      this._bufferBuilder.append((high & 65280) >>> 8);
      this._bufferBuilder.append(high & 255);
      this._bufferBuilder.append((low & 4278190080) >>> 24);
      this._bufferBuilder.append((low & 16711680) >>> 16);
      this._bufferBuilder.append((low & 65280) >>> 8);
      this._bufferBuilder.append(low & 255);
    }
    constructor() {
      this._bufferBuilder = new (0, $e8379818650e2442$export$93654d4f2d6cd524)();
      this._textEncoder = new TextEncoder();
    }
  };

  // node_modules/webrtc-adapter/src/js/utils.js
  var logDisabled_ = true;
  var deprecationWarnings_ = true;
  function extractVersion(uastring, expr, pos) {
    const match = uastring.match(expr);
    return match && match.length >= pos && parseFloat(match[pos], 10);
  }
  function wrapPeerConnectionEvent(window2, eventNameToWrap, wrapper) {
    if (!window2.RTCPeerConnection) {
      return;
    }
    const addEventListener = Object.getOwnPropertyDescriptor(
      EventTarget.prototype,
      "addEventListener"
    );
    if (!addEventListener.writable) {
      log2("Unable to polyfill events");
      return;
    }
    const proto = window2.RTCPeerConnection.prototype;
    const nativeAddEventListener = proto.addEventListener;
    proto.addEventListener = function(nativeEventName, cb) {
      if (nativeEventName !== eventNameToWrap) {
        return nativeAddEventListener.apply(this, arguments);
      }
      const wrappedCallback = (e) => {
        const modifiedEvent = wrapper(e);
        if (modifiedEvent) {
          if (cb.handleEvent) {
            cb.handleEvent(modifiedEvent);
          } else {
            cb(modifiedEvent);
          }
        }
      };
      this._eventMap = this._eventMap || {};
      if (!this._eventMap[eventNameToWrap]) {
        this._eventMap[eventNameToWrap] = /* @__PURE__ */ new Map();
      }
      this._eventMap[eventNameToWrap].set(cb, wrappedCallback);
      return nativeAddEventListener.apply(this, [
        nativeEventName,
        wrappedCallback
      ]);
    };
    const nativeRemoveEventListener = proto.removeEventListener;
    proto.removeEventListener = function(nativeEventName, cb) {
      if (nativeEventName !== eventNameToWrap || !this._eventMap || !this._eventMap[eventNameToWrap]) {
        return nativeRemoveEventListener.apply(this, arguments);
      }
      if (!this._eventMap[eventNameToWrap].has(cb)) {
        return nativeRemoveEventListener.apply(this, arguments);
      }
      const unwrappedCb = this._eventMap[eventNameToWrap].get(cb);
      this._eventMap[eventNameToWrap].delete(cb);
      if (this._eventMap[eventNameToWrap].size === 0) {
        delete this._eventMap[eventNameToWrap];
      }
      if (Object.keys(this._eventMap).length === 0) {
        delete this._eventMap;
      }
      return nativeRemoveEventListener.apply(this, [
        nativeEventName,
        unwrappedCb
      ]);
    };
    Object.defineProperty(proto, "on" + eventNameToWrap, {
      get() {
        return this["_on" + eventNameToWrap];
      },
      set(cb) {
        if (this["_on" + eventNameToWrap]) {
          this.removeEventListener(
            eventNameToWrap,
            this["_on" + eventNameToWrap]
          );
          delete this["_on" + eventNameToWrap];
        }
        if (cb) {
          this.addEventListener(
            eventNameToWrap,
            this["_on" + eventNameToWrap] = cb
          );
        }
      },
      enumerable: true,
      configurable: true
    });
  }
  function disableLog(bool) {
    if (typeof bool !== "boolean") {
      return new Error("Argument type: " + typeof bool + ". Please use a boolean.");
    }
    logDisabled_ = bool;
    return bool ? "adapter.js logging disabled" : "adapter.js logging enabled";
  }
  function disableWarnings(bool) {
    if (typeof bool !== "boolean") {
      return new Error("Argument type: " + typeof bool + ". Please use a boolean.");
    }
    deprecationWarnings_ = !bool;
    return "adapter.js deprecation warnings " + (bool ? "disabled" : "enabled");
  }
  function log2() {
    if (typeof window === "object") {
      if (logDisabled_) {
        return;
      }
      if (typeof console !== "undefined" && typeof console.log === "function") {
        console.log.apply(console, arguments);
      }
    }
  }
  function deprecated(oldMethod, newMethod) {
    if (!deprecationWarnings_) {
      return;
    }
    console.warn(oldMethod + " is deprecated, please use " + newMethod + " instead.");
  }
  function detectBrowser(window2) {
    const result = { browser: null, version: null };
    if (typeof window2 === "undefined" || !window2.navigator || !window2.navigator.userAgent) {
      result.browser = "Not a browser.";
      return result;
    }
    const { navigator: navigator2 } = window2;
    if (navigator2.userAgentData && navigator2.userAgentData.brands) {
      const chromium = navigator2.userAgentData.brands.find((brand) => {
        return brand.brand === "Chromium";
      });
      if (chromium) {
        const version = parseInt(chromium.version, 10);
        if (version >= 90) {
          return { browser: "chrome", version };
        }
      }
    }
    if (navigator2.mozGetUserMedia) {
      result.browser = "firefox";
      result.version = parseInt(extractVersion(
        navigator2.userAgent,
        /Firefox\/(\d+)\./,
        1
      ));
    } else if (navigator2.webkitGetUserMedia || window2.isSecureContext === false && window2.webkitRTCPeerConnection) {
      result.browser = "chrome";
      result.version = parseInt(extractVersion(
        navigator2.userAgent,
        /Chrom(e|ium)\/(\d+)\./,
        2
      )) || null;
    } else if (window2.RTCPeerConnection && navigator2.userAgent.match(/AppleWebKit\/(\d+)\./)) {
      result.browser = "safari";
      result.version = parseInt(extractVersion(
        navigator2.userAgent,
        /AppleWebKit\/(\d+)\./,
        1
      ));
      result.supportsUnifiedPlan = window2.RTCRtpTransceiver && "currentDirection" in window2.RTCRtpTransceiver.prototype;
      result._safariVersion = extractVersion(
        navigator2.userAgent,
        /Version\/(\d+(\.?\d+))/,
        1
      );
    } else {
      result.browser = "Not a supported browser.";
      return result;
    }
    return result;
  }
  function isObject(val) {
    return Object.prototype.toString.call(val) === "[object Object]";
  }
  function compactObject(data) {
    if (!isObject(data)) {
      return data;
    }
    return Object.keys(data).reduce(function(accumulator, key) {
      const isObj = isObject(data[key]);
      const value = isObj ? compactObject(data[key]) : data[key];
      const isEmptyObject = isObj && !Object.keys(value).length;
      if (value === void 0 || isEmptyObject) {
        return accumulator;
      }
      return Object.assign(accumulator, { [key]: value });
    }, {});
  }
  function walkStats(stats, base, resultSet) {
    if (!base || resultSet.has(base.id)) {
      return;
    }
    resultSet.set(base.id, base);
    Object.keys(base).forEach((name) => {
      if (name.endsWith("Id")) {
        walkStats(stats, stats.get(base[name]), resultSet);
      } else if (name.endsWith("Ids")) {
        base[name].forEach((id) => {
          walkStats(stats, stats.get(id), resultSet);
        });
      }
    });
  }
  function filterStats(result, track, outbound) {
    const streamStatsType = outbound ? "outbound-rtp" : "inbound-rtp";
    const filteredResult = /* @__PURE__ */ new Map();
    if (track === null) {
      return filteredResult;
    }
    const trackStats = [];
    result.forEach((value) => {
      if (value.type === "track" && value.trackIdentifier === track.id) {
        trackStats.push(value);
      }
    });
    trackStats.forEach((trackStat) => {
      result.forEach((stats) => {
        if (stats.type === streamStatsType && stats.trackId === trackStat.id) {
          walkStats(result, stats, filteredResult);
        }
      });
    });
    return filteredResult;
  }

  // node_modules/webrtc-adapter/src/js/chrome/chrome_shim.js
  var chrome_shim_exports = {};
  __export(chrome_shim_exports, {
    fixNegotiationNeeded: () => fixNegotiationNeeded,
    shimAddTrackRemoveTrack: () => shimAddTrackRemoveTrack,
    shimAddTrackRemoveTrackWithNative: () => shimAddTrackRemoveTrackWithNative,
    shimGetSendersWithDtmf: () => shimGetSendersWithDtmf,
    shimGetUserMedia: () => shimGetUserMedia,
    shimMediaStream: () => shimMediaStream,
    shimOnTrack: () => shimOnTrack,
    shimPeerConnection: () => shimPeerConnection,
    shimSenderReceiverGetStats: () => shimSenderReceiverGetStats
  });

  // node_modules/webrtc-adapter/src/js/chrome/getusermedia.js
  var logging = log2;
  function shimGetUserMedia(window2, browserDetails) {
    if (browserDetails.version >= 64) {
      return;
    }
    const navigator2 = window2 && window2.navigator;
    if (!navigator2.mediaDevices) {
      return;
    }
    const constraintsToChrome_ = function(c) {
      if (typeof c !== "object" || c.mandatory || c.optional) {
        return c;
      }
      const cc = {};
      Object.keys(c).forEach((key) => {
        if (key === "require" || key === "advanced" || key === "mediaSource") {
          return;
        }
        const r = typeof c[key] === "object" ? c[key] : { ideal: c[key] };
        if (r.exact !== void 0 && typeof r.exact === "number") {
          r.min = r.max = r.exact;
        }
        const oldname_ = function(prefix, name) {
          if (prefix) {
            return prefix + name.charAt(0).toUpperCase() + name.slice(1);
          }
          return name === "deviceId" ? "sourceId" : name;
        };
        if (r.ideal !== void 0) {
          cc.optional = cc.optional || [];
          let oc = {};
          if (typeof r.ideal === "number") {
            oc[oldname_("min", key)] = r.ideal;
            cc.optional.push(oc);
            oc = {};
            oc[oldname_("max", key)] = r.ideal;
            cc.optional.push(oc);
          } else {
            oc[oldname_("", key)] = r.ideal;
            cc.optional.push(oc);
          }
        }
        if (r.exact !== void 0 && typeof r.exact !== "number") {
          cc.mandatory = cc.mandatory || {};
          cc.mandatory[oldname_("", key)] = r.exact;
        } else {
          ["min", "max"].forEach((mix2) => {
            if (r[mix2] !== void 0) {
              cc.mandatory = cc.mandatory || {};
              cc.mandatory[oldname_(mix2, key)] = r[mix2];
            }
          });
        }
      });
      if (c.advanced) {
        cc.optional = (cc.optional || []).concat(c.advanced);
      }
      return cc;
    };
    const shimConstraints_ = function(constraints, func) {
      if (browserDetails.version >= 61) {
        return func(constraints);
      }
      constraints = JSON.parse(JSON.stringify(constraints));
      if (constraints && typeof constraints.audio === "object") {
        const remap = function(obj, a, b) {
          if (a in obj && !(b in obj)) {
            obj[b] = obj[a];
            delete obj[a];
          }
        };
        constraints = JSON.parse(JSON.stringify(constraints));
        remap(constraints.audio, "autoGainControl", "googAutoGainControl");
        remap(constraints.audio, "noiseSuppression", "googNoiseSuppression");
        constraints.audio = constraintsToChrome_(constraints.audio);
      }
      if (constraints && typeof constraints.video === "object") {
        let face = constraints.video.facingMode;
        face = face && (typeof face === "object" ? face : { ideal: face });
        const getSupportedFacingModeLies = browserDetails.version < 66;
        if (face && (face.exact === "user" || face.exact === "environment" || face.ideal === "user" || face.ideal === "environment") && !(navigator2.mediaDevices.getSupportedConstraints && navigator2.mediaDevices.getSupportedConstraints().facingMode && !getSupportedFacingModeLies)) {
          delete constraints.video.facingMode;
          let matches;
          if (face.exact === "environment" || face.ideal === "environment") {
            matches = ["back", "rear"];
          } else if (face.exact === "user" || face.ideal === "user") {
            matches = ["front"];
          }
          if (matches) {
            return navigator2.mediaDevices.enumerateDevices().then((devices) => {
              devices = devices.filter((d) => d.kind === "videoinput");
              let dev = devices.find((d) => matches.some((match) => d.label.toLowerCase().includes(match)));
              if (!dev && devices.length && matches.includes("back")) {
                dev = devices[devices.length - 1];
              }
              if (dev) {
                constraints.video.deviceId = face.exact ? { exact: dev.deviceId } : { ideal: dev.deviceId };
              }
              constraints.video = constraintsToChrome_(constraints.video);
              logging("chrome: " + JSON.stringify(constraints));
              return func(constraints);
            });
          }
        }
        constraints.video = constraintsToChrome_(constraints.video);
      }
      logging("chrome: " + JSON.stringify(constraints));
      return func(constraints);
    };
    const shimError_ = function(e) {
      if (browserDetails.version >= 64) {
        return e;
      }
      return {
        name: {
          PermissionDeniedError: "NotAllowedError",
          PermissionDismissedError: "NotAllowedError",
          InvalidStateError: "NotAllowedError",
          DevicesNotFoundError: "NotFoundError",
          ConstraintNotSatisfiedError: "OverconstrainedError",
          TrackStartError: "NotReadableError",
          MediaDeviceFailedDueToShutdown: "NotAllowedError",
          MediaDeviceKillSwitchOn: "NotAllowedError",
          TabCaptureError: "AbortError",
          ScreenCaptureError: "AbortError",
          DeviceCaptureError: "AbortError"
        }[e.name] || e.name,
        message: e.message,
        constraint: e.constraint || e.constraintName,
        toString() {
          return this.name + (this.message && ": ") + this.message;
        }
      };
    };
    const getUserMedia_ = function(constraints, onSuccess, onError) {
      shimConstraints_(constraints, (c) => {
        navigator2.webkitGetUserMedia(c, onSuccess, (e) => {
          if (onError) {
            onError(shimError_(e));
          }
        });
      });
    };
    navigator2.getUserMedia = getUserMedia_.bind(navigator2);
    if (navigator2.mediaDevices.getUserMedia) {
      const origGetUserMedia = navigator2.mediaDevices.getUserMedia.bind(navigator2.mediaDevices);
      navigator2.mediaDevices.getUserMedia = function(cs) {
        return shimConstraints_(cs, (c) => origGetUserMedia(c).then((stream) => {
          if (c.audio && !stream.getAudioTracks().length || c.video && !stream.getVideoTracks().length) {
            stream.getTracks().forEach((track) => {
              track.stop();
            });
            throw new DOMException("", "NotFoundError");
          }
          return stream;
        }, (e) => Promise.reject(shimError_(e))));
      };
    }
  }

  // node_modules/webrtc-adapter/src/js/chrome/chrome_shim.js
  function shimMediaStream(window2) {
    window2.MediaStream = window2.MediaStream || window2.webkitMediaStream;
  }
  function shimOnTrack(window2, browserDetails) {
    if (browserDetails.version > 102) {
      return;
    }
    if (typeof window2 === "object" && window2.RTCPeerConnection && !("ontrack" in window2.RTCPeerConnection.prototype)) {
      Object.defineProperty(window2.RTCPeerConnection.prototype, "ontrack", {
        get() {
          return this._ontrack;
        },
        set(f) {
          if (this._ontrack) {
            this.removeEventListener("track", this._ontrack);
          }
          this.addEventListener("track", this._ontrack = f);
        },
        enumerable: true,
        configurable: true
      });
      const origSetRemoteDescription = window2.RTCPeerConnection.prototype.setRemoteDescription;
      window2.RTCPeerConnection.prototype.setRemoteDescription = function setRemoteDescription() {
        if (!this._ontrackpoly) {
          this._ontrackpoly = (e) => {
            e.stream.addEventListener("addtrack", (te) => {
              let receiver;
              if (window2.RTCPeerConnection.prototype.getReceivers) {
                receiver = this.getReceivers().find((r) => r.track && r.track.id === te.track.id);
              } else {
                receiver = { track: te.track };
              }
              const event = new Event("track");
              event.track = te.track;
              event.receiver = receiver;
              event.transceiver = { receiver };
              event.streams = [e.stream];
              this.dispatchEvent(event);
            });
            e.stream.getTracks().forEach((track) => {
              let receiver;
              if (window2.RTCPeerConnection.prototype.getReceivers) {
                receiver = this.getReceivers().find((r) => r.track && r.track.id === track.id);
              } else {
                receiver = { track };
              }
              const event = new Event("track");
              event.track = track;
              event.receiver = receiver;
              event.transceiver = { receiver };
              event.streams = [e.stream];
              this.dispatchEvent(event);
            });
          };
          this.addEventListener("addstream", this._ontrackpoly);
        }
        return origSetRemoteDescription.apply(this, arguments);
      };
    } else {
      wrapPeerConnectionEvent(window2, "track", (e) => {
        if (!e.transceiver) {
          Object.defineProperty(
            e,
            "transceiver",
            { value: { receiver: e.receiver } }
          );
        }
        return e;
      });
    }
  }
  function shimGetSendersWithDtmf(window2) {
    if (typeof window2 === "object" && window2.RTCPeerConnection && !("getSenders" in window2.RTCPeerConnection.prototype) && "createDTMFSender" in window2.RTCPeerConnection.prototype) {
      const shimSenderWithDtmf = function(pc, track) {
        return {
          track,
          get dtmf() {
            if (this._dtmf === void 0) {
              if (track.kind === "audio") {
                this._dtmf = pc.createDTMFSender(track);
              } else {
                this._dtmf = null;
              }
            }
            return this._dtmf;
          },
          _pc: pc
        };
      };
      if (!window2.RTCPeerConnection.prototype.getSenders) {
        window2.RTCPeerConnection.prototype.getSenders = function getSenders() {
          this._senders = this._senders || [];
          return this._senders.slice();
        };
        const origAddTrack = window2.RTCPeerConnection.prototype.addTrack;
        window2.RTCPeerConnection.prototype.addTrack = function addTrack(track, stream) {
          let sender2 = origAddTrack.apply(this, arguments);
          if (!sender2) {
            sender2 = shimSenderWithDtmf(this, track);
            this._senders.push(sender2);
          }
          return sender2;
        };
        const origRemoveTrack = window2.RTCPeerConnection.prototype.removeTrack;
        window2.RTCPeerConnection.prototype.removeTrack = function removeTrack(sender2) {
          origRemoveTrack.apply(this, arguments);
          const idx = this._senders.indexOf(sender2);
          if (idx !== -1) {
            this._senders.splice(idx, 1);
          }
        };
      }
      const origAddStream = window2.RTCPeerConnection.prototype.addStream;
      window2.RTCPeerConnection.prototype.addStream = function addStream(stream) {
        this._senders = this._senders || [];
        origAddStream.apply(this, [stream]);
        stream.getTracks().forEach((track) => {
          this._senders.push(shimSenderWithDtmf(this, track));
        });
      };
      const origRemoveStream = window2.RTCPeerConnection.prototype.removeStream;
      window2.RTCPeerConnection.prototype.removeStream = function removeStream(stream) {
        this._senders = this._senders || [];
        origRemoveStream.apply(this, [stream]);
        stream.getTracks().forEach((track) => {
          const sender2 = this._senders.find((s) => s.track === track);
          if (sender2) {
            this._senders.splice(this._senders.indexOf(sender2), 1);
          }
        });
      };
    } else if (typeof window2 === "object" && window2.RTCPeerConnection && "getSenders" in window2.RTCPeerConnection.prototype && "createDTMFSender" in window2.RTCPeerConnection.prototype && window2.RTCRtpSender && !("dtmf" in window2.RTCRtpSender.prototype)) {
      const origGetSenders = window2.RTCPeerConnection.prototype.getSenders;
      window2.RTCPeerConnection.prototype.getSenders = function getSenders() {
        const senders = origGetSenders.apply(this, []);
        senders.forEach((sender2) => sender2._pc = this);
        return senders;
      };
      Object.defineProperty(window2.RTCRtpSender.prototype, "dtmf", {
        get() {
          if (this._dtmf === void 0) {
            if (this.track.kind === "audio") {
              this._dtmf = this._pc.createDTMFSender(this.track);
            } else {
              this._dtmf = null;
            }
          }
          return this._dtmf;
        }
      });
    }
  }
  function shimSenderReceiverGetStats(window2, browserDetails) {
    if (browserDetails.version >= 67) {
      return;
    }
    if (!(typeof window2 === "object" && window2.RTCPeerConnection && window2.RTCRtpSender && window2.RTCRtpReceiver)) {
      return;
    }
    if (!("getStats" in window2.RTCRtpSender.prototype)) {
      const origGetSenders = window2.RTCPeerConnection.prototype.getSenders;
      if (origGetSenders) {
        window2.RTCPeerConnection.prototype.getSenders = function getSenders() {
          const senders = origGetSenders.apply(this, []);
          senders.forEach((sender2) => sender2._pc = this);
          return senders;
        };
      }
      const origAddTrack = window2.RTCPeerConnection.prototype.addTrack;
      if (origAddTrack) {
        window2.RTCPeerConnection.prototype.addTrack = function addTrack() {
          const sender2 = origAddTrack.apply(this, arguments);
          sender2._pc = this;
          return sender2;
        };
      }
      window2.RTCRtpSender.prototype.getStats = function getStats() {
        const sender2 = this;
        return this._pc.getStats().then((result) => (
          /* Note: this will include stats of all senders that
           *   send a track with the same id as sender.track as
           *   it is not possible to identify the RTCRtpSender.
           */
          filterStats(result, sender2.track, true)
        ));
      };
    }
    if (!("getStats" in window2.RTCRtpReceiver.prototype)) {
      const origGetReceivers = window2.RTCPeerConnection.prototype.getReceivers;
      if (origGetReceivers) {
        window2.RTCPeerConnection.prototype.getReceivers = function getReceivers() {
          const receivers = origGetReceivers.apply(this, []);
          receivers.forEach((receiver) => receiver._pc = this);
          return receivers;
        };
      }
      wrapPeerConnectionEvent(window2, "track", (e) => {
        e.receiver._pc = e.srcElement;
        return e;
      });
      window2.RTCRtpReceiver.prototype.getStats = function getStats() {
        const receiver = this;
        return this._pc.getStats().then((result) => filterStats(result, receiver.track, false));
      };
    }
    if (!("getStats" in window2.RTCRtpSender.prototype && "getStats" in window2.RTCRtpReceiver.prototype)) {
      return;
    }
    const origGetStats = window2.RTCPeerConnection.prototype.getStats;
    window2.RTCPeerConnection.prototype.getStats = function getStats() {
      if (arguments.length > 0 && arguments[0] instanceof window2.MediaStreamTrack) {
        const track = arguments[0];
        let sender2;
        let receiver;
        let err;
        this.getSenders().forEach((s) => {
          if (s.track === track) {
            if (sender2) {
              err = true;
            } else {
              sender2 = s;
            }
          }
        });
        this.getReceivers().forEach((r) => {
          if (r.track === track) {
            if (receiver) {
              err = true;
            } else {
              receiver = r;
            }
          }
          return r.track === track;
        });
        if (err || sender2 && receiver) {
          return Promise.reject(new DOMException(
            "There are more than one sender or receiver for the track.",
            "InvalidAccessError"
          ));
        } else if (sender2) {
          return sender2.getStats();
        } else if (receiver) {
          return receiver.getStats();
        }
        return Promise.reject(new DOMException(
          "There is no sender or receiver for the track.",
          "InvalidAccessError"
        ));
      }
      return origGetStats.apply(this, arguments);
    };
  }
  function shimAddTrackRemoveTrackWithNative(window2) {
    window2.RTCPeerConnection.prototype.getLocalStreams = function getLocalStreams() {
      this._shimmedLocalStreams = this._shimmedLocalStreams || {};
      return Object.keys(this._shimmedLocalStreams).map((streamId) => this._shimmedLocalStreams[streamId][0]);
    };
    const origAddTrack = window2.RTCPeerConnection.prototype.addTrack;
    window2.RTCPeerConnection.prototype.addTrack = function addTrack(track, stream) {
      if (!stream) {
        return origAddTrack.apply(this, arguments);
      }
      this._shimmedLocalStreams = this._shimmedLocalStreams || {};
      const sender2 = origAddTrack.apply(this, arguments);
      if (!this._shimmedLocalStreams[stream.id]) {
        this._shimmedLocalStreams[stream.id] = [stream, sender2];
      } else if (this._shimmedLocalStreams[stream.id].indexOf(sender2) === -1) {
        this._shimmedLocalStreams[stream.id].push(sender2);
      }
      return sender2;
    };
    const origAddStream = window2.RTCPeerConnection.prototype.addStream;
    window2.RTCPeerConnection.prototype.addStream = function addStream(stream) {
      this._shimmedLocalStreams = this._shimmedLocalStreams || {};
      stream.getTracks().forEach((track) => {
        const alreadyExists = this.getSenders().find((s) => s.track === track);
        if (alreadyExists) {
          throw new DOMException(
            "Track already exists.",
            "InvalidAccessError"
          );
        }
      });
      const existingSenders = this.getSenders();
      origAddStream.apply(this, arguments);
      const newSenders = this.getSenders().filter((newSender) => existingSenders.indexOf(newSender) === -1);
      this._shimmedLocalStreams[stream.id] = [stream].concat(newSenders);
    };
    const origRemoveStream = window2.RTCPeerConnection.prototype.removeStream;
    window2.RTCPeerConnection.prototype.removeStream = function removeStream(stream) {
      this._shimmedLocalStreams = this._shimmedLocalStreams || {};
      delete this._shimmedLocalStreams[stream.id];
      return origRemoveStream.apply(this, arguments);
    };
    const origRemoveTrack = window2.RTCPeerConnection.prototype.removeTrack;
    window2.RTCPeerConnection.prototype.removeTrack = function removeTrack(sender2) {
      this._shimmedLocalStreams = this._shimmedLocalStreams || {};
      if (sender2) {
        Object.keys(this._shimmedLocalStreams).forEach((streamId) => {
          const idx = this._shimmedLocalStreams[streamId].indexOf(sender2);
          if (idx !== -1) {
            this._shimmedLocalStreams[streamId].splice(idx, 1);
          }
          if (this._shimmedLocalStreams[streamId].length === 1) {
            delete this._shimmedLocalStreams[streamId];
          }
        });
      }
      return origRemoveTrack.apply(this, arguments);
    };
  }
  function shimAddTrackRemoveTrack(window2, browserDetails) {
    if (!window2.RTCPeerConnection) {
      return;
    }
    if (window2.RTCPeerConnection.prototype.addTrack && browserDetails.version >= 65) {
      return shimAddTrackRemoveTrackWithNative(window2);
    }
    const origGetLocalStreams = window2.RTCPeerConnection.prototype.getLocalStreams;
    window2.RTCPeerConnection.prototype.getLocalStreams = function getLocalStreams() {
      const nativeStreams = origGetLocalStreams.apply(this);
      this._reverseStreams = this._reverseStreams || {};
      return nativeStreams.map((stream) => this._reverseStreams[stream.id]);
    };
    const origAddStream = window2.RTCPeerConnection.prototype.addStream;
    window2.RTCPeerConnection.prototype.addStream = function addStream(stream) {
      this._streams = this._streams || {};
      this._reverseStreams = this._reverseStreams || {};
      stream.getTracks().forEach((track) => {
        const alreadyExists = this.getSenders().find((s) => s.track === track);
        if (alreadyExists) {
          throw new DOMException(
            "Track already exists.",
            "InvalidAccessError"
          );
        }
      });
      if (!this._reverseStreams[stream.id]) {
        const newStream = new window2.MediaStream(stream.getTracks());
        this._streams[stream.id] = newStream;
        this._reverseStreams[newStream.id] = stream;
        stream = newStream;
      }
      origAddStream.apply(this, [stream]);
    };
    const origRemoveStream = window2.RTCPeerConnection.prototype.removeStream;
    window2.RTCPeerConnection.prototype.removeStream = function removeStream(stream) {
      this._streams = this._streams || {};
      this._reverseStreams = this._reverseStreams || {};
      origRemoveStream.apply(this, [this._streams[stream.id] || stream]);
      delete this._reverseStreams[this._streams[stream.id] ? this._streams[stream.id].id : stream.id];
      delete this._streams[stream.id];
    };
    window2.RTCPeerConnection.prototype.addTrack = function addTrack(track, stream) {
      if (this.signalingState === "closed") {
        throw new DOMException(
          "The RTCPeerConnection's signalingState is 'closed'.",
          "InvalidStateError"
        );
      }
      const streams = [].slice.call(arguments, 1);
      if (streams.length !== 1 || !streams[0].getTracks().find((t) => t === track)) {
        throw new DOMException(
          "The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.",
          "NotSupportedError"
        );
      }
      const alreadyExists = this.getSenders().find((s) => s.track === track);
      if (alreadyExists) {
        throw new DOMException(
          "Track already exists.",
          "InvalidAccessError"
        );
      }
      this._streams = this._streams || {};
      this._reverseStreams = this._reverseStreams || {};
      const oldStream = this._streams[stream.id];
      if (oldStream) {
        oldStream.addTrack(track);
        Promise.resolve().then(() => {
          this.dispatchEvent(new Event("negotiationneeded"));
        });
      } else {
        const newStream = new window2.MediaStream([track]);
        this._streams[stream.id] = newStream;
        this._reverseStreams[newStream.id] = stream;
        this.addStream(newStream);
      }
      return this.getSenders().find((s) => s.track === track);
    };
    function replaceInternalStreamId(pc, description) {
      let sdp2 = description.sdp;
      Object.keys(pc._reverseStreams || []).forEach((internalId) => {
        const externalStream = pc._reverseStreams[internalId];
        const internalStream = pc._streams[externalStream.id];
        sdp2 = sdp2.replace(
          new RegExp(internalStream.id, "g"),
          externalStream.id
        );
      });
      return new RTCSessionDescription({
        type: description.type,
        sdp: sdp2
      });
    }
    function replaceExternalStreamId(pc, description) {
      let sdp2 = description.sdp;
      Object.keys(pc._reverseStreams || []).forEach((internalId) => {
        const externalStream = pc._reverseStreams[internalId];
        const internalStream = pc._streams[externalStream.id];
        sdp2 = sdp2.replace(
          new RegExp(externalStream.id, "g"),
          internalStream.id
        );
      });
      return new RTCSessionDescription({
        type: description.type,
        sdp: sdp2
      });
    }
    ["createOffer", "createAnswer"].forEach(function(method) {
      const nativeMethod = window2.RTCPeerConnection.prototype[method];
      const methodObj = { [method]() {
        const args = arguments;
        const isLegacyCall = arguments.length && typeof arguments[0] === "function";
        if (isLegacyCall) {
          return nativeMethod.apply(this, [
            (description) => {
              const desc = replaceInternalStreamId(this, description);
              args[0].apply(null, [desc]);
            },
            (err) => {
              if (args[1]) {
                args[1].apply(null, err);
              }
            },
            arguments[2]
          ]);
        }
        return nativeMethod.apply(this, arguments).then((description) => replaceInternalStreamId(this, description));
      } };
      window2.RTCPeerConnection.prototype[method] = methodObj[method];
    });
    const origSetLocalDescription = window2.RTCPeerConnection.prototype.setLocalDescription;
    window2.RTCPeerConnection.prototype.setLocalDescription = function setLocalDescription() {
      if (!arguments.length || !arguments[0].type) {
        return origSetLocalDescription.apply(this, arguments);
      }
      arguments[0] = replaceExternalStreamId(this, arguments[0]);
      return origSetLocalDescription.apply(this, arguments);
    };
    const origLocalDescription = Object.getOwnPropertyDescriptor(
      window2.RTCPeerConnection.prototype,
      "localDescription"
    );
    Object.defineProperty(
      window2.RTCPeerConnection.prototype,
      "localDescription",
      {
        get() {
          const description = origLocalDescription.get.apply(this);
          if (description.type === "") {
            return description;
          }
          return replaceInternalStreamId(this, description);
        }
      }
    );
    window2.RTCPeerConnection.prototype.removeTrack = function removeTrack(sender2) {
      if (this.signalingState === "closed") {
        throw new DOMException(
          "The RTCPeerConnection's signalingState is 'closed'.",
          "InvalidStateError"
        );
      }
      if (!sender2._pc) {
        throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.", "TypeError");
      }
      const isLocal = sender2._pc === this;
      if (!isLocal) {
        throw new DOMException(
          "Sender was not created by this connection.",
          "InvalidAccessError"
        );
      }
      this._streams = this._streams || {};
      let stream;
      Object.keys(this._streams).forEach((streamid) => {
        const hasTrack = this._streams[streamid].getTracks().find((track) => sender2.track === track);
        if (hasTrack) {
          stream = this._streams[streamid];
        }
      });
      if (stream) {
        if (stream.getTracks().length === 1) {
          this.removeStream(this._reverseStreams[stream.id]);
        } else {
          stream.removeTrack(sender2.track);
        }
        this.dispatchEvent(new Event("negotiationneeded"));
      }
    };
  }
  function shimPeerConnection(window2, browserDetails) {
    if (!window2.RTCPeerConnection && window2.webkitRTCPeerConnection) {
      window2.RTCPeerConnection = window2.webkitRTCPeerConnection;
    }
    if (!window2.RTCPeerConnection) {
      return;
    }
    if (browserDetails.version < 53) {
      ["setLocalDescription", "setRemoteDescription", "addIceCandidate"].forEach(function(method) {
        const nativeMethod = window2.RTCPeerConnection.prototype[method];
        const methodObj = { [method]() {
          arguments[0] = new (method === "addIceCandidate" ? window2.RTCIceCandidate : window2.RTCSessionDescription)(arguments[0]);
          return nativeMethod.apply(this, arguments);
        } };
        window2.RTCPeerConnection.prototype[method] = methodObj[method];
      });
    }
  }
  function fixNegotiationNeeded(window2, browserDetails) {
    if (browserDetails.version > 102) {
      return;
    }
    wrapPeerConnectionEvent(window2, "negotiationneeded", (e) => {
      const pc = e.target;
      if (browserDetails.version < 72 || pc.getConfiguration && pc.getConfiguration().sdpSemantics === "plan-b") {
        if (pc.signalingState !== "stable") {
          return;
        }
      }
      return e;
    });
  }

  // node_modules/webrtc-adapter/src/js/firefox/firefox_shim.js
  var firefox_shim_exports = {};
  __export(firefox_shim_exports, {
    shimAddTransceiver: () => shimAddTransceiver,
    shimCreateAnswer: () => shimCreateAnswer,
    shimCreateOffer: () => shimCreateOffer,
    shimGetDisplayMedia: () => shimGetDisplayMedia,
    shimGetParameters: () => shimGetParameters,
    shimGetStats: () => shimGetStats,
    shimGetUserMedia: () => shimGetUserMedia2,
    shimOnTrack: () => shimOnTrack2,
    shimPeerConnection: () => shimPeerConnection2,
    shimRTCDataChannel: () => shimRTCDataChannel,
    shimReceiverGetStats: () => shimReceiverGetStats,
    shimRemoveStream: () => shimRemoveStream,
    shimSenderGetStats: () => shimSenderGetStats
  });

  // node_modules/webrtc-adapter/src/js/firefox/getusermedia.js
  function shimGetUserMedia2(window2, browserDetails) {
    const navigator2 = window2 && window2.navigator;
    if (!navigator2.mediaDevices) {
      return;
    }
    const MediaStreamTrack = window2 && window2.MediaStreamTrack;
    navigator2.getUserMedia = function(constraints, onSuccess, onError) {
      deprecated(
        "navigator.getUserMedia",
        "navigator.mediaDevices.getUserMedia"
      );
      navigator2.mediaDevices.getUserMedia(constraints).then(onSuccess, onError);
    };
    if (!(browserDetails.version > 55 && "autoGainControl" in navigator2.mediaDevices.getSupportedConstraints())) {
      const remap = function(obj, a, b) {
        if (a in obj && !(b in obj)) {
          obj[b] = obj[a];
          delete obj[a];
        }
      };
      const nativeGetUserMedia = navigator2.mediaDevices.getUserMedia.bind(navigator2.mediaDevices);
      navigator2.mediaDevices.getUserMedia = function(c) {
        if (typeof c === "object" && typeof c.audio === "object") {
          c = JSON.parse(JSON.stringify(c));
          remap(c.audio, "autoGainControl", "mozAutoGainControl");
          remap(c.audio, "noiseSuppression", "mozNoiseSuppression");
        }
        return nativeGetUserMedia(c);
      };
      if (MediaStreamTrack && MediaStreamTrack.prototype.getSettings) {
        const nativeGetSettings = MediaStreamTrack.prototype.getSettings;
        MediaStreamTrack.prototype.getSettings = function() {
          const obj = nativeGetSettings.apply(this, arguments);
          remap(obj, "mozAutoGainControl", "autoGainControl");
          remap(obj, "mozNoiseSuppression", "noiseSuppression");
          return obj;
        };
      }
      if (MediaStreamTrack && MediaStreamTrack.prototype.applyConstraints) {
        const nativeApplyConstraints = MediaStreamTrack.prototype.applyConstraints;
        MediaStreamTrack.prototype.applyConstraints = function(c) {
          if (this.kind === "audio" && typeof c === "object") {
            c = JSON.parse(JSON.stringify(c));
            remap(c, "autoGainControl", "mozAutoGainControl");
            remap(c, "noiseSuppression", "mozNoiseSuppression");
          }
          return nativeApplyConstraints.apply(this, [c]);
        };
      }
    }
  }

  // node_modules/webrtc-adapter/src/js/firefox/getdisplaymedia.js
  function shimGetDisplayMedia(window2, preferredMediaSource) {
    if (!window2.navigator.mediaDevices) {
      return;
    }
    if (window2.navigator.mediaDevices && "getDisplayMedia" in window2.navigator.mediaDevices) {
      return;
    }
    window2.navigator.mediaDevices.getDisplayMedia = function getDisplayMedia(constraints) {
      if (!(constraints && constraints.video)) {
        const err = new DOMException("getDisplayMedia without video constraints is undefined");
        err.name = "NotFoundError";
        err.code = 8;
        return Promise.reject(err);
      }
      if (constraints.video === true) {
        constraints.video = { mediaSource: preferredMediaSource };
      } else {
        constraints.video.mediaSource = preferredMediaSource;
      }
      return window2.navigator.mediaDevices.getUserMedia(constraints);
    };
  }

  // node_modules/webrtc-adapter/src/js/firefox/firefox_shim.js
  function shimOnTrack2(window2) {
    if (typeof window2 === "object" && window2.RTCTrackEvent && "receiver" in window2.RTCTrackEvent.prototype && !("transceiver" in window2.RTCTrackEvent.prototype)) {
      Object.defineProperty(window2.RTCTrackEvent.prototype, "transceiver", {
        get() {
          return { receiver: this.receiver };
        }
      });
    }
  }
  function shimPeerConnection2(window2, browserDetails) {
    if (typeof window2 !== "object" || !(window2.RTCPeerConnection || window2.mozRTCPeerConnection)) {
      return;
    }
    if (!window2.RTCPeerConnection && window2.mozRTCPeerConnection) {
      window2.RTCPeerConnection = window2.mozRTCPeerConnection;
    }
    if (browserDetails.version < 53) {
      ["setLocalDescription", "setRemoteDescription", "addIceCandidate"].forEach(function(method) {
        const nativeMethod = window2.RTCPeerConnection.prototype[method];
        const methodObj = { [method]() {
          arguments[0] = new (method === "addIceCandidate" ? window2.RTCIceCandidate : window2.RTCSessionDescription)(arguments[0]);
          return nativeMethod.apply(this, arguments);
        } };
        window2.RTCPeerConnection.prototype[method] = methodObj[method];
      });
    }
  }
  function shimGetStats(window2, browserDetails) {
    if (typeof window2 !== "object" || !(window2.RTCPeerConnection || window2.mozRTCPeerConnection)) {
      return;
    }
    if (browserDetails.version >= 151) {
      return;
    }
    const modernStatsTypes = {
      inboundrtp: "inbound-rtp",
      outboundrtp: "outbound-rtp",
      candidatepair: "candidate-pair",
      localcandidate: "local-candidate",
      remotecandidate: "remote-candidate"
    };
    const nativeGetStats = window2.RTCPeerConnection.prototype.getStats;
    window2.RTCPeerConnection.prototype.getStats = function getStats() {
      const [selector, onSucc, onErr] = arguments;
      if (this.signalingState === "closed") {
        return Promise.resolve(/* @__PURE__ */ new Map());
      }
      return nativeGetStats.apply(this, [selector || null]).then((stats) => {
        if (browserDetails.version < 53 && !onSucc) {
          try {
            stats.forEach((stat) => {
              stat.type = modernStatsTypes[stat.type] || stat.type;
            });
          } catch (e) {
            if (e.name !== "TypeError") {
              throw e;
            }
            stats.forEach((stat, i) => {
              stats.set(i, Object.assign({}, stat, {
                type: modernStatsTypes[stat.type] || stat.type
              }));
            });
          }
        }
        return stats;
      }).then(onSucc, onErr);
    };
  }
  function shimSenderGetStats(window2) {
    if (!(typeof window2 === "object" && window2.RTCPeerConnection && window2.RTCRtpSender)) {
      return;
    }
    if (window2.RTCRtpSender && "getStats" in window2.RTCRtpSender.prototype) {
      return;
    }
    const origGetSenders = window2.RTCPeerConnection.prototype.getSenders;
    if (origGetSenders) {
      window2.RTCPeerConnection.prototype.getSenders = function getSenders() {
        const senders = origGetSenders.apply(this, []);
        senders.forEach((sender2) => sender2._pc = this);
        return senders;
      };
    }
    const origAddTrack = window2.RTCPeerConnection.prototype.addTrack;
    if (origAddTrack) {
      window2.RTCPeerConnection.prototype.addTrack = function addTrack() {
        const sender2 = origAddTrack.apply(this, arguments);
        sender2._pc = this;
        return sender2;
      };
    }
    window2.RTCRtpSender.prototype.getStats = function getStats() {
      return this.track ? this._pc.getStats(this.track) : Promise.resolve(/* @__PURE__ */ new Map());
    };
  }
  function shimReceiverGetStats(window2) {
    if (!(typeof window2 === "object" && window2.RTCPeerConnection && window2.RTCRtpSender)) {
      return;
    }
    if (window2.RTCRtpSender && "getStats" in window2.RTCRtpReceiver.prototype) {
      return;
    }
    const origGetReceivers = window2.RTCPeerConnection.prototype.getReceivers;
    if (origGetReceivers) {
      window2.RTCPeerConnection.prototype.getReceivers = function getReceivers() {
        const receivers = origGetReceivers.apply(this, []);
        receivers.forEach((receiver) => receiver._pc = this);
        return receivers;
      };
    }
    wrapPeerConnectionEvent(window2, "track", (e) => {
      e.receiver._pc = e.srcElement;
      return e;
    });
    window2.RTCRtpReceiver.prototype.getStats = function getStats() {
      return this._pc.getStats(this.track);
    };
  }
  function shimRemoveStream(window2) {
    if (!window2.RTCPeerConnection || "removeStream" in window2.RTCPeerConnection.prototype) {
      return;
    }
    window2.RTCPeerConnection.prototype.removeStream = function removeStream(stream) {
      deprecated("removeStream", "removeTrack");
      this.getSenders().forEach((sender2) => {
        if (sender2.track && stream.getTracks().includes(sender2.track)) {
          this.removeTrack(sender2);
        }
      });
    };
  }
  function shimRTCDataChannel(window2) {
    if (window2.DataChannel && !window2.RTCDataChannel) {
      window2.RTCDataChannel = window2.DataChannel;
    }
  }
  function shimAddTransceiver(window2, browserDetails) {
    if (!(typeof window2 === "object" && window2.RTCPeerConnection)) {
      return;
    }
    if (browserDetails.version >= 110) {
      return;
    }
    const origAddTransceiver = window2.RTCPeerConnection.prototype.addTransceiver;
    if (origAddTransceiver) {
      window2.RTCPeerConnection.prototype.addTransceiver = function addTransceiver() {
        this.setParametersPromises = [];
        let sendEncodings = arguments[1] && arguments[1].sendEncodings;
        if (sendEncodings === void 0) {
          sendEncodings = [];
        }
        sendEncodings = [...sendEncodings];
        const shouldPerformCheck = sendEncodings.length > 0;
        if (shouldPerformCheck) {
          sendEncodings.forEach((encodingParam) => {
            if ("rid" in encodingParam) {
              const ridRegex = /^[a-z0-9]{0,16}$/i;
              if (!ridRegex.test(encodingParam.rid)) {
                throw new TypeError("Invalid RID value provided.");
              }
            }
            if ("scaleResolutionDownBy" in encodingParam) {
              if (!(parseFloat(encodingParam.scaleResolutionDownBy) >= 1)) {
                throw new RangeError("scale_resolution_down_by must be >= 1.0");
              }
            }
            if ("maxFramerate" in encodingParam) {
              if (!(parseFloat(encodingParam.maxFramerate) >= 0)) {
                throw new RangeError("max_framerate must be >= 0.0");
              }
            }
          });
        }
        const transceiver = origAddTransceiver.apply(this, arguments);
        if (shouldPerformCheck) {
          const { sender: sender2 } = transceiver;
          const params = sender2.getParameters();
          if (!("encodings" in params) || // Avoid being fooled by patched getParameters() below.
          params.encodings.length === 1 && Object.keys(params.encodings[0]).length === 0) {
            params.encodings = sendEncodings;
            sender2.sendEncodings = sendEncodings;
            this.setParametersPromises.push(
              sender2.setParameters(params).then(() => {
                delete sender2.sendEncodings;
              }).catch(() => {
                delete sender2.sendEncodings;
              })
            );
          }
        }
        return transceiver;
      };
    }
  }
  function shimGetParameters(window2, browserDetails) {
    if (!(typeof window2 === "object" && window2.RTCRtpSender)) {
      return;
    }
    if (browserDetails.version >= 110) {
      return;
    }
    const origGetParameters = window2.RTCRtpSender.prototype.getParameters;
    if (origGetParameters) {
      window2.RTCRtpSender.prototype.getParameters = function getParameters() {
        const params = origGetParameters.apply(this, arguments);
        if (!("encodings" in params)) {
          params.encodings = [].concat(this.sendEncodings || [{}]);
        }
        return params;
      };
    }
  }
  function shimCreateOffer(window2, browserDetails) {
    if (!(typeof window2 === "object" && window2.RTCPeerConnection)) {
      return;
    }
    if (browserDetails.version >= 110) {
      return;
    }
    const origCreateOffer = window2.RTCPeerConnection.prototype.createOffer;
    window2.RTCPeerConnection.prototype.createOffer = function createOffer() {
      if (this.setParametersPromises && this.setParametersPromises.length) {
        return Promise.all(this.setParametersPromises).then(() => {
          return origCreateOffer.apply(this, arguments);
        }).finally(() => {
          this.setParametersPromises = [];
        });
      }
      return origCreateOffer.apply(this, arguments);
    };
  }
  function shimCreateAnswer(window2, browserDetails) {
    if (!(typeof window2 === "object" && window2.RTCPeerConnection)) {
      return;
    }
    if (browserDetails.version >= 110) {
      return;
    }
    const origCreateAnswer = window2.RTCPeerConnection.prototype.createAnswer;
    window2.RTCPeerConnection.prototype.createAnswer = function createAnswer() {
      if (this.setParametersPromises && this.setParametersPromises.length) {
        return Promise.all(this.setParametersPromises).then(() => {
          return origCreateAnswer.apply(this, arguments);
        }).finally(() => {
          this.setParametersPromises = [];
        });
      }
      return origCreateAnswer.apply(this, arguments);
    };
  }

  // node_modules/webrtc-adapter/src/js/safari/safari_shim.js
  var safari_shim_exports = {};
  __export(safari_shim_exports, {
    shimAudioContext: () => shimAudioContext,
    shimCallbacksAPI: () => shimCallbacksAPI,
    shimConstraints: () => shimConstraints,
    shimCreateOfferLegacy: () => shimCreateOfferLegacy,
    shimGetUserMedia: () => shimGetUserMedia3,
    shimLocalStreamsAPI: () => shimLocalStreamsAPI,
    shimRTCIceServerUrls: () => shimRTCIceServerUrls,
    shimRemoteStreamsAPI: () => shimRemoteStreamsAPI,
    shimTrackEventTransceiver: () => shimTrackEventTransceiver
  });
  function shimLocalStreamsAPI(window2) {
    if (typeof window2 !== "object" || !window2.RTCPeerConnection) {
      return;
    }
    if (!("getLocalStreams" in window2.RTCPeerConnection.prototype)) {
      window2.RTCPeerConnection.prototype.getLocalStreams = function getLocalStreams() {
        if (!this._localStreams) {
          this._localStreams = [];
        }
        return this._localStreams;
      };
    }
    if (!("addStream" in window2.RTCPeerConnection.prototype)) {
      const _addTrack = window2.RTCPeerConnection.prototype.addTrack;
      window2.RTCPeerConnection.prototype.addStream = function addStream(stream) {
        if (!this._localStreams) {
          this._localStreams = [];
        }
        if (!this._localStreams.includes(stream)) {
          this._localStreams.push(stream);
        }
        stream.getAudioTracks().forEach((track) => _addTrack.call(
          this,
          track,
          stream
        ));
        stream.getVideoTracks().forEach((track) => _addTrack.call(
          this,
          track,
          stream
        ));
      };
      window2.RTCPeerConnection.prototype.addTrack = function addTrack(track, ...streams) {
        if (streams) {
          streams.forEach((stream) => {
            if (!this._localStreams) {
              this._localStreams = [stream];
            } else if (!this._localStreams.includes(stream)) {
              this._localStreams.push(stream);
            }
          });
        }
        return _addTrack.apply(this, arguments);
      };
    }
    if (!("removeStream" in window2.RTCPeerConnection.prototype)) {
      window2.RTCPeerConnection.prototype.removeStream = function removeStream(stream) {
        if (!this._localStreams) {
          this._localStreams = [];
        }
        const index = this._localStreams.indexOf(stream);
        if (index === -1) {
          return;
        }
        this._localStreams.splice(index, 1);
        const tracks = stream.getTracks();
        this.getSenders().forEach((sender2) => {
          if (tracks.includes(sender2.track)) {
            this.removeTrack(sender2);
          }
        });
      };
    }
  }
  function shimRemoteStreamsAPI(window2) {
    if (typeof window2 !== "object" || !window2.RTCPeerConnection) {
      return;
    }
    if (!("getRemoteStreams" in window2.RTCPeerConnection.prototype)) {
      window2.RTCPeerConnection.prototype.getRemoteStreams = function getRemoteStreams() {
        return this._remoteStreams ? this._remoteStreams : [];
      };
    }
    if (!("onaddstream" in window2.RTCPeerConnection.prototype)) {
      Object.defineProperty(window2.RTCPeerConnection.prototype, "onaddstream", {
        get() {
          return this._onaddstream;
        },
        set(f) {
          if (this._onaddstream) {
            this.removeEventListener("addstream", this._onaddstream);
            this.removeEventListener("track", this._onaddstreampoly);
          }
          this.addEventListener("addstream", this._onaddstream = f);
          this.addEventListener("track", this._onaddstreampoly = (e) => {
            e.streams.forEach((stream) => {
              if (!this._remoteStreams) {
                this._remoteStreams = [];
              }
              if (this._remoteStreams.includes(stream)) {
                return;
              }
              this._remoteStreams.push(stream);
              const event = new Event("addstream");
              event.stream = stream;
              this.dispatchEvent(event);
            });
          });
        }
      });
      const origSetRemoteDescription = window2.RTCPeerConnection.prototype.setRemoteDescription;
      window2.RTCPeerConnection.prototype.setRemoteDescription = function setRemoteDescription() {
        const pc = this;
        if (!this._onaddstreampoly) {
          this.addEventListener("track", this._onaddstreampoly = function(e) {
            e.streams.forEach((stream) => {
              if (!pc._remoteStreams) {
                pc._remoteStreams = [];
              }
              if (pc._remoteStreams.indexOf(stream) >= 0) {
                return;
              }
              pc._remoteStreams.push(stream);
              const event = new Event("addstream");
              event.stream = stream;
              pc.dispatchEvent(event);
            });
          });
        }
        return origSetRemoteDescription.apply(pc, arguments);
      };
    }
  }
  function shimCallbacksAPI(window2) {
    if (typeof window2 !== "object" || !window2.RTCPeerConnection) {
      return;
    }
    const prototype = window2.RTCPeerConnection.prototype;
    const origCreateOffer = prototype.createOffer;
    const origCreateAnswer = prototype.createAnswer;
    const setLocalDescription = prototype.setLocalDescription;
    const setRemoteDescription = prototype.setRemoteDescription;
    const addIceCandidate = prototype.addIceCandidate;
    prototype.createOffer = function createOffer(successCallback, failureCallback) {
      const options = arguments.length >= 2 ? arguments[2] : arguments[0];
      const promise = origCreateOffer.apply(this, [options]);
      if (!failureCallback) {
        return promise;
      }
      promise.then(successCallback, failureCallback);
      return Promise.resolve();
    };
    prototype.createAnswer = function createAnswer(successCallback, failureCallback) {
      const options = arguments.length >= 2 ? arguments[2] : arguments[0];
      const promise = origCreateAnswer.apply(this, [options]);
      if (!failureCallback) {
        return promise;
      }
      promise.then(successCallback, failureCallback);
      return Promise.resolve();
    };
    let withCallback = function(description, successCallback, failureCallback) {
      const promise = setLocalDescription.apply(this, [description]);
      if (!failureCallback) {
        return promise;
      }
      promise.then(successCallback, failureCallback);
      return Promise.resolve();
    };
    prototype.setLocalDescription = withCallback;
    withCallback = function(description, successCallback, failureCallback) {
      const promise = setRemoteDescription.apply(this, [description]);
      if (!failureCallback) {
        return promise;
      }
      promise.then(successCallback, failureCallback);
      return Promise.resolve();
    };
    prototype.setRemoteDescription = withCallback;
    withCallback = function(candidate, successCallback, failureCallback) {
      const promise = addIceCandidate.apply(this, [candidate]);
      if (!failureCallback) {
        return promise;
      }
      promise.then(successCallback, failureCallback);
      return Promise.resolve();
    };
    prototype.addIceCandidate = withCallback;
  }
  function shimGetUserMedia3(window2) {
    const navigator2 = window2 && window2.navigator;
    if (navigator2.mediaDevices && navigator2.mediaDevices.getUserMedia) {
      const mediaDevices = navigator2.mediaDevices;
      const _getUserMedia = mediaDevices.getUserMedia.bind(mediaDevices);
      navigator2.mediaDevices.getUserMedia = (constraints) => {
        return _getUserMedia(shimConstraints(constraints));
      };
    }
    if (!navigator2.getUserMedia && navigator2.mediaDevices && navigator2.mediaDevices.getUserMedia) {
      navigator2.getUserMedia = function getUserMedia(constraints, cb, errcb) {
        navigator2.mediaDevices.getUserMedia(constraints).then(cb, errcb);
      }.bind(navigator2);
    }
  }
  function shimConstraints(constraints) {
    if (constraints && constraints.video !== void 0) {
      return Object.assign(
        {},
        constraints,
        { video: compactObject(constraints.video) }
      );
    }
    return constraints;
  }
  function shimRTCIceServerUrls(window2) {
    if (!window2.RTCPeerConnection) {
      return;
    }
    const OrigPeerConnection = window2.RTCPeerConnection;
    window2.RTCPeerConnection = function RTCPeerConnection2(pcConfig, pcConstraints) {
      if (pcConfig && pcConfig.iceServers) {
        const newIceServers = [];
        for (let i = 0; i < pcConfig.iceServers.length; i++) {
          let server = pcConfig.iceServers[i];
          if (server.urls === void 0 && server.url) {
            deprecated("RTCIceServer.url", "RTCIceServer.urls");
            server = JSON.parse(JSON.stringify(server));
            server.urls = server.url;
            delete server.url;
            newIceServers.push(server);
          } else {
            newIceServers.push(pcConfig.iceServers[i]);
          }
        }
        pcConfig.iceServers = newIceServers;
      }
      return new OrigPeerConnection(pcConfig, pcConstraints);
    };
    window2.RTCPeerConnection.prototype = OrigPeerConnection.prototype;
    if ("generateCertificate" in OrigPeerConnection) {
      Object.defineProperty(window2.RTCPeerConnection, "generateCertificate", {
        get() {
          return OrigPeerConnection.generateCertificate;
        }
      });
    }
  }
  function shimTrackEventTransceiver(window2) {
    if (typeof window2 === "object" && window2.RTCTrackEvent && "receiver" in window2.RTCTrackEvent.prototype && !("transceiver" in window2.RTCTrackEvent.prototype)) {
      Object.defineProperty(window2.RTCTrackEvent.prototype, "transceiver", {
        get() {
          return { receiver: this.receiver };
        }
      });
    }
  }
  function shimCreateOfferLegacy(window2) {
    const origCreateOffer = window2.RTCPeerConnection.prototype.createOffer;
    window2.RTCPeerConnection.prototype.createOffer = function createOffer(offerOptions) {
      if (offerOptions) {
        if (typeof offerOptions.offerToReceiveAudio !== "undefined") {
          offerOptions.offerToReceiveAudio = !!offerOptions.offerToReceiveAudio;
        }
        const audioTransceiver = this.getTransceivers().find((transceiver) => transceiver.receiver.track.kind === "audio");
        if (offerOptions.offerToReceiveAudio === false && audioTransceiver) {
          if (audioTransceiver.direction === "sendrecv") {
            if (audioTransceiver.setDirection) {
              audioTransceiver.setDirection("sendonly");
            } else {
              audioTransceiver.direction = "sendonly";
            }
          } else if (audioTransceiver.direction === "recvonly") {
            if (audioTransceiver.setDirection) {
              audioTransceiver.setDirection("inactive");
            } else {
              audioTransceiver.direction = "inactive";
            }
          }
        } else if (offerOptions.offerToReceiveAudio === true && !audioTransceiver) {
          this.addTransceiver("audio", { direction: "recvonly" });
        }
        if (typeof offerOptions.offerToReceiveVideo !== "undefined") {
          offerOptions.offerToReceiveVideo = !!offerOptions.offerToReceiveVideo;
        }
        const videoTransceiver = this.getTransceivers().find((transceiver) => transceiver.receiver.track.kind === "video");
        if (offerOptions.offerToReceiveVideo === false && videoTransceiver) {
          if (videoTransceiver.direction === "sendrecv") {
            if (videoTransceiver.setDirection) {
              videoTransceiver.setDirection("sendonly");
            } else {
              videoTransceiver.direction = "sendonly";
            }
          } else if (videoTransceiver.direction === "recvonly") {
            if (videoTransceiver.setDirection) {
              videoTransceiver.setDirection("inactive");
            } else {
              videoTransceiver.direction = "inactive";
            }
          }
        } else if (offerOptions.offerToReceiveVideo === true && !videoTransceiver) {
          this.addTransceiver("video", { direction: "recvonly" });
        }
      }
      return origCreateOffer.apply(this, arguments);
    };
  }
  function shimAudioContext(window2) {
    if (typeof window2 !== "object" || window2.AudioContext) {
      return;
    }
    window2.AudioContext = window2.webkitAudioContext;
  }

  // node_modules/webrtc-adapter/src/js/common_shim.js
  var common_shim_exports = {};
  __export(common_shim_exports, {
    removeExtmapAllowMixed: () => removeExtmapAllowMixed,
    shimAddIceCandidateNullOrEmpty: () => shimAddIceCandidateNullOrEmpty,
    shimConnectionState: () => shimConnectionState,
    shimMaxMessageSize: () => shimMaxMessageSize,
    shimParameterlessSetLocalDescription: () => shimParameterlessSetLocalDescription,
    shimRTCIceCandidate: () => shimRTCIceCandidate,
    shimRTCIceCandidateRelayProtocol: () => shimRTCIceCandidateRelayProtocol,
    shimSendThrowTypeError: () => shimSendThrowTypeError
  });
  var import_sdp = __toESM(require_sdp());
  function shimRTCIceCandidate(window2) {
    if (!window2.RTCIceCandidate || window2.RTCIceCandidate && "foundation" in window2.RTCIceCandidate.prototype) {
      return;
    }
    const NativeRTCIceCandidate = window2.RTCIceCandidate;
    window2.RTCIceCandidate = function RTCIceCandidate(args) {
      if (typeof args === "object" && args.candidate && args.candidate.indexOf("a=") === 0) {
        args = JSON.parse(JSON.stringify(args));
        args.candidate = args.candidate.substring(2);
      }
      if (args.candidate && args.candidate.length) {
        const nativeCandidate = new NativeRTCIceCandidate(args);
        const parsedCandidate = import_sdp.default.parseCandidate(args.candidate);
        for (const key in parsedCandidate) {
          if (!(key in nativeCandidate)) {
            Object.defineProperty(
              nativeCandidate,
              key,
              { value: parsedCandidate[key] }
            );
          }
        }
        nativeCandidate.toJSON = function toJSON() {
          return {
            candidate: nativeCandidate.candidate,
            sdpMid: nativeCandidate.sdpMid,
            sdpMLineIndex: nativeCandidate.sdpMLineIndex,
            usernameFragment: nativeCandidate.usernameFragment
          };
        };
        return nativeCandidate;
      }
      return new NativeRTCIceCandidate(args);
    };
    window2.RTCIceCandidate.prototype = NativeRTCIceCandidate.prototype;
    wrapPeerConnectionEvent(window2, "icecandidate", (e) => {
      if (e.candidate) {
        Object.defineProperty(e, "candidate", {
          value: new window2.RTCIceCandidate(e.candidate),
          writable: "false"
        });
      }
      return e;
    });
  }
  function shimRTCIceCandidateRelayProtocol(window2) {
    if (!window2.RTCIceCandidate || window2.RTCIceCandidate && "relayProtocol" in window2.RTCIceCandidate.prototype) {
      return;
    }
    wrapPeerConnectionEvent(window2, "icecandidate", (e) => {
      if (e.candidate) {
        const parsedCandidate = import_sdp.default.parseCandidate(e.candidate.candidate);
        if (parsedCandidate.type === "relay") {
          e.candidate.relayProtocol = {
            0: "tls",
            1: "tcp",
            2: "udp"
          }[parsedCandidate.priority >> 24];
        }
      }
      return e;
    });
  }
  function shimMaxMessageSize(window2, browserDetails) {
    if (!window2.RTCPeerConnection) {
      return;
    }
    if (browserDetails.browser === "chrome" && browserDetails.version > 102) {
      return;
    }
    if (browserDetails.browser === "firefox" && browserDetails.version >= 113) {
      return;
    }
    if (!("sctp" in window2.RTCPeerConnection.prototype)) {
      Object.defineProperty(window2.RTCPeerConnection.prototype, "sctp", {
        get() {
          return typeof this._sctp === "undefined" ? null : this._sctp;
        }
      });
    }
    const sctpInDescription = function(description) {
      if (!description || !description.sdp) {
        return false;
      }
      const sections = import_sdp.default.splitSections(description.sdp);
      sections.shift();
      return sections.some((mediaSection) => {
        const mLine = import_sdp.default.parseMLine(mediaSection);
        return mLine && mLine.kind === "application" && mLine.protocol.indexOf("SCTP") !== -1;
      });
    };
    const getRemoteFirefoxVersion = function(description) {
      const match = description.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);
      if (match === null || match.length < 2) {
        return -1;
      }
      const version = parseInt(match[1], 10);
      return version !== version ? -1 : version;
    };
    const getCanSendMaxMessageSize = function(remoteIsFirefox) {
      let canSendMaxMessageSize = 65536;
      if (browserDetails.browser === "firefox") {
        if (browserDetails.version < 57) {
          if (remoteIsFirefox === -1) {
            canSendMaxMessageSize = 16384;
          } else {
            canSendMaxMessageSize = 2147483637;
          }
        } else if (browserDetails.version < 60) {
          canSendMaxMessageSize = browserDetails.version === 57 ? 65535 : 65536;
        } else {
          canSendMaxMessageSize = 2147483637;
        }
      }
      return canSendMaxMessageSize;
    };
    const getMaxMessageSize = function(description, remoteIsFirefox) {
      let maxMessageSize = 65536;
      if (browserDetails.browser === "firefox" && browserDetails.version === 57) {
        maxMessageSize = 65535;
      }
      const match = import_sdp.default.matchPrefix(
        description.sdp,
        "a=max-message-size:"
      );
      if (match.length > 0) {
        maxMessageSize = parseInt(match[0].substring(19), 10);
      } else if (browserDetails.browser === "firefox" && remoteIsFirefox !== -1) {
        maxMessageSize = 2147483637;
      }
      return maxMessageSize;
    };
    const origSetRemoteDescription = window2.RTCPeerConnection.prototype.setRemoteDescription;
    window2.RTCPeerConnection.prototype.setRemoteDescription = function setRemoteDescription() {
      this._sctp = null;
      if (browserDetails.browser === "chrome" && browserDetails.version >= 76) {
        const { sdpSemantics } = this.getConfiguration();
        if (sdpSemantics === "plan-b") {
          Object.defineProperty(this, "sctp", {
            get() {
              return typeof this._sctp === "undefined" ? null : this._sctp;
            },
            enumerable: true,
            configurable: true
          });
        }
      }
      if (sctpInDescription(arguments[0])) {
        const isFirefox = getRemoteFirefoxVersion(arguments[0]);
        const canSendMMS = getCanSendMaxMessageSize(isFirefox);
        const remoteMMS = getMaxMessageSize(arguments[0], isFirefox);
        let maxMessageSize;
        if (canSendMMS === 0 && remoteMMS === 0) {
          maxMessageSize = Number.POSITIVE_INFINITY;
        } else if (canSendMMS === 0 || remoteMMS === 0) {
          maxMessageSize = Math.max(canSendMMS, remoteMMS);
        } else {
          maxMessageSize = Math.min(canSendMMS, remoteMMS);
        }
        const sctp = {};
        Object.defineProperty(sctp, "maxMessageSize", {
          get() {
            return maxMessageSize;
          }
        });
        this._sctp = sctp;
      }
      return origSetRemoteDescription.apply(this, arguments);
    };
  }
  function shimSendThrowTypeError(window2, browserDetails) {
    if (!(window2.RTCPeerConnection && "createDataChannel" in window2.RTCPeerConnection.prototype)) {
      return;
    }
    if (browserDetails.browser === "chrome" && browserDetails.version >= 149) {
      return;
    }
    if (browserDetails.browser === "firefox" && browserDetails.version > 60) {
      return;
    }
    function wrapDcSend(dc, pc) {
      const origDataChannelSend = dc.send;
      dc.send = function send2() {
        const data = arguments[0];
        const length = data.length || data.size || data.byteLength;
        if (dc.readyState === "open" && pc.sctp && length > pc.sctp.maxMessageSize) {
          throw new TypeError("Message too large (can send a maximum of " + pc.sctp.maxMessageSize + " bytes)");
        }
        return origDataChannelSend.apply(dc, arguments);
      };
    }
    const origCreateDataChannel = window2.RTCPeerConnection.prototype.createDataChannel;
    window2.RTCPeerConnection.prototype.createDataChannel = function createDataChannel() {
      const dataChannel = origCreateDataChannel.apply(this, arguments);
      wrapDcSend(dataChannel, this);
      return dataChannel;
    };
    wrapPeerConnectionEvent(window2, "datachannel", (e) => {
      wrapDcSend(e.channel, e.target);
      return e;
    });
  }
  function shimConnectionState(window2) {
    if (!window2.RTCPeerConnection || "connectionState" in window2.RTCPeerConnection.prototype) {
      return;
    }
    const proto = window2.RTCPeerConnection.prototype;
    Object.defineProperty(proto, "connectionState", {
      get() {
        return {
          completed: "connected",
          checking: "connecting"
        }[this.iceConnectionState] || this.iceConnectionState;
      },
      enumerable: true,
      configurable: true
    });
    Object.defineProperty(proto, "onconnectionstatechange", {
      get() {
        return this._onconnectionstatechange || null;
      },
      set(cb) {
        if (this._onconnectionstatechange) {
          this.removeEventListener(
            "connectionstatechange",
            this._onconnectionstatechange
          );
          delete this._onconnectionstatechange;
        }
        if (cb) {
          this.addEventListener(
            "connectionstatechange",
            this._onconnectionstatechange = cb
          );
        }
      },
      enumerable: true,
      configurable: true
    });
    ["setLocalDescription", "setRemoteDescription"].forEach((method) => {
      const origMethod = proto[method];
      proto[method] = function() {
        if (!this._connectionstatechangepoly) {
          this._connectionstatechangepoly = (e) => {
            const pc = e.target;
            if (pc._lastConnectionState !== pc.connectionState) {
              pc._lastConnectionState = pc.connectionState;
              const newEvent = new Event("connectionstatechange", e);
              pc.dispatchEvent(newEvent);
            }
            return e;
          };
          this.addEventListener(
            "iceconnectionstatechange",
            this._connectionstatechangepoly
          );
        }
        return origMethod.apply(this, arguments);
      };
    });
  }
  function removeExtmapAllowMixed(window2, browserDetails) {
    if (!window2.RTCPeerConnection) {
      return;
    }
    if (browserDetails.browser === "chrome" && browserDetails.version >= 71) {
      return;
    }
    if (browserDetails.browser === "safari" && browserDetails._safariVersion >= 13.1) {
      return;
    }
    const nativeSRD = window2.RTCPeerConnection.prototype.setRemoteDescription;
    window2.RTCPeerConnection.prototype.setRemoteDescription = function setRemoteDescription(desc) {
      if (desc && desc.sdp && desc.sdp.indexOf("\na=extmap-allow-mixed") !== -1) {
        const sdp2 = desc.sdp.split("\n").filter((line2) => {
          return line2.trim() !== "a=extmap-allow-mixed";
        }).join("\n");
        if (window2.RTCSessionDescription && desc instanceof window2.RTCSessionDescription) {
          arguments[0] = new window2.RTCSessionDescription({
            type: desc.type,
            sdp: sdp2
          });
        } else {
          desc.sdp = sdp2;
        }
      }
      return nativeSRD.apply(this, arguments);
    };
  }
  function shimAddIceCandidateNullOrEmpty(window2, browserDetails) {
    if (!(window2.RTCPeerConnection && window2.RTCPeerConnection.prototype)) {
      return;
    }
    const nativeAddIceCandidate = window2.RTCPeerConnection.prototype.addIceCandidate;
    if (!nativeAddIceCandidate || nativeAddIceCandidate.length === 0) {
      return;
    }
    window2.RTCPeerConnection.prototype.addIceCandidate = function addIceCandidate() {
      if (!arguments[0]) {
        if (arguments[1]) {
          arguments[1].apply(null);
        }
        return Promise.resolve();
      }
      if ((browserDetails.browser === "chrome" && browserDetails.version < 78 || browserDetails.browser === "firefox" && browserDetails.version < 68 || browserDetails.browser === "safari") && arguments[0] && arguments[0].candidate === "") {
        return Promise.resolve();
      }
      return nativeAddIceCandidate.apply(this, arguments);
    };
  }
  function shimParameterlessSetLocalDescription(window2, browserDetails) {
    if (!(window2.RTCPeerConnection && window2.RTCPeerConnection.prototype)) {
      return;
    }
    const nativeSetLocalDescription = window2.RTCPeerConnection.prototype.setLocalDescription;
    if (!nativeSetLocalDescription || nativeSetLocalDescription.length === 0) {
      return;
    }
    window2.RTCPeerConnection.prototype.setLocalDescription = function setLocalDescription() {
      let desc = arguments[0] || {};
      if (typeof desc !== "object" || desc.type && desc.sdp) {
        return nativeSetLocalDescription.apply(this, arguments);
      }
      desc = { type: desc.type, sdp: desc.sdp };
      if (!desc.type) {
        switch (this.signalingState) {
          case "stable":
          case "have-local-offer":
          case "have-remote-pranswer":
            desc.type = "offer";
            break;
          default:
            desc.type = "answer";
            break;
        }
      }
      if (desc.sdp || desc.type !== "offer" && desc.type !== "answer") {
        return nativeSetLocalDescription.apply(this, [desc]);
      }
      const func = desc.type === "offer" ? this.createOffer : this.createAnswer;
      return func.apply(this).then((d) => nativeSetLocalDescription.apply(this, [d]));
    };
  }

  // node_modules/webrtc-adapter/src/js/adapter_factory.js
  var sdp = __toESM(require_sdp());
  function adapterFactory({ window: window2 } = {}, options = {
    shimChrome: true,
    shimFirefox: true,
    shimSafari: true
  }) {
    const logging2 = log2;
    const browserDetails = detectBrowser(window2);
    const adapter2 = {
      browserDetails,
      commonShim: common_shim_exports,
      extractVersion,
      disableLog,
      disableWarnings,
      // Expose sdp as a convenience. For production apps include directly.
      sdp
    };
    switch (browserDetails.browser) {
      case "chrome":
        if (!chrome_shim_exports || !shimPeerConnection || !options.shimChrome) {
          logging2("Chrome shim is not included in this adapter release.");
          return adapter2;
        }
        if (browserDetails.version === null) {
          logging2("Chrome shim can not determine version, not shimming.");
          return adapter2;
        }
        logging2("adapter.js shimming chrome.");
        adapter2.browserShim = chrome_shim_exports;
        shimAddIceCandidateNullOrEmpty(window2, browserDetails);
        shimParameterlessSetLocalDescription(window2, browserDetails);
        shimGetUserMedia(window2, browserDetails);
        shimMediaStream(window2, browserDetails);
        shimPeerConnection(window2, browserDetails);
        shimOnTrack(window2, browserDetails);
        shimAddTrackRemoveTrack(window2, browserDetails);
        shimGetSendersWithDtmf(window2, browserDetails);
        shimSenderReceiverGetStats(window2, browserDetails);
        fixNegotiationNeeded(window2, browserDetails);
        shimRTCIceCandidate(window2, browserDetails);
        shimRTCIceCandidateRelayProtocol(window2, browserDetails);
        shimConnectionState(window2, browserDetails);
        shimMaxMessageSize(window2, browserDetails);
        shimSendThrowTypeError(window2, browserDetails);
        removeExtmapAllowMixed(window2, browserDetails);
        break;
      case "firefox":
        if (!firefox_shim_exports || !shimPeerConnection2 || !options.shimFirefox) {
          logging2("Firefox shim is not included in this adapter release.");
          return adapter2;
        }
        logging2("adapter.js shimming firefox.");
        adapter2.browserShim = firefox_shim_exports;
        shimAddIceCandidateNullOrEmpty(window2, browserDetails);
        shimParameterlessSetLocalDescription(window2, browserDetails);
        shimGetUserMedia2(window2, browserDetails);
        shimPeerConnection2(window2, browserDetails);
        shimGetStats(window2, browserDetails);
        shimOnTrack2(window2, browserDetails);
        shimRemoveStream(window2, browserDetails);
        shimSenderGetStats(window2, browserDetails);
        shimReceiverGetStats(window2, browserDetails);
        shimRTCDataChannel(window2, browserDetails);
        shimAddTransceiver(window2, browserDetails);
        shimGetParameters(window2, browserDetails);
        shimCreateOffer(window2, browserDetails);
        shimCreateAnswer(window2, browserDetails);
        shimRTCIceCandidate(window2, browserDetails);
        shimConnectionState(window2, browserDetails);
        shimMaxMessageSize(window2, browserDetails);
        shimSendThrowTypeError(window2, browserDetails);
        break;
      case "safari":
        if (!safari_shim_exports || !options.shimSafari) {
          logging2("Safari shim is not included in this adapter release.");
          return adapter2;
        }
        logging2("adapter.js shimming safari.");
        adapter2.browserShim = safari_shim_exports;
        shimAddIceCandidateNullOrEmpty(window2, browserDetails);
        shimParameterlessSetLocalDescription(window2, browserDetails);
        shimRTCIceServerUrls(window2, browserDetails);
        shimCreateOfferLegacy(window2, browserDetails);
        shimCallbacksAPI(window2, browserDetails);
        shimLocalStreamsAPI(window2, browserDetails);
        shimRemoteStreamsAPI(window2, browserDetails);
        shimTrackEventTransceiver(window2, browserDetails);
        shimGetUserMedia3(window2, browserDetails);
        shimAudioContext(window2, browserDetails);
        shimRTCIceCandidate(window2, browserDetails);
        shimRTCIceCandidateRelayProtocol(window2, browserDetails);
        shimMaxMessageSize(window2, browserDetails);
        shimSendThrowTypeError(window2, browserDetails);
        removeExtmapAllowMixed(window2, browserDetails);
        break;
      default:
        logging2("Unsupported browser!");
        break;
    }
    return adapter2;
  }

  // node_modules/webrtc-adapter/src/js/adapter_core.js
  var adapter = adapterFactory({ window: typeof window === "undefined" ? void 0 : window });
  var adapter_core_default = adapter;

  // node_modules/peerjs/dist/bundler.mjs
  function $parcel$export(e, n, v, s) {
    Object.defineProperty(e, n, { get: v, set: s, enumerable: true, configurable: true });
  }
  var $fcbcc7538a6776d5$export$f1c5f4c9cb95390b = class {
    constructor() {
      this.chunkedMTU = 16300;
      this._dataCount = 1;
      this.chunk = (blob) => {
        const chunks = [];
        const size = blob.byteLength;
        const total2 = Math.ceil(size / this.chunkedMTU);
        let index = 0;
        let start = 0;
        while (start < size) {
          const end = Math.min(size, start + this.chunkedMTU);
          const b = blob.slice(start, end);
          const chunk = {
            __peerData: this._dataCount,
            n: index,
            data: b,
            total: total2
          };
          chunks.push(chunk);
          start = end;
          index++;
        }
        this._dataCount++;
        return chunks;
      };
    }
  };
  function $fcbcc7538a6776d5$export$52c89ebcdc4f53f2(bufs) {
    let size = 0;
    for (const buf of bufs) size += buf.byteLength;
    const result = new Uint8Array(size);
    let offset = 0;
    for (const buf of bufs) {
      result.set(buf, offset);
      offset += buf.byteLength;
    }
    return result;
  }
  var $fb63e766cfafaab9$var$webRTCAdapter = (
    //@ts-ignore
    (0, adapter_core_default).default || (0, adapter_core_default)
  );
  var $fb63e766cfafaab9$export$25be9502477c137d = new class {
    isWebRTCSupported() {
      return typeof RTCPeerConnection !== "undefined";
    }
    isBrowserSupported() {
      const browser = this.getBrowser();
      const version = this.getVersion();
      const validBrowser = this.supportedBrowsers.includes(browser);
      if (!validBrowser) return false;
      if (browser === "chrome") return version >= this.minChromeVersion;
      if (browser === "firefox") return version >= this.minFirefoxVersion;
      if (browser === "safari") return !this.isIOS && version >= this.minSafariVersion;
      return false;
    }
    getBrowser() {
      return $fb63e766cfafaab9$var$webRTCAdapter.browserDetails.browser;
    }
    getVersion() {
      return $fb63e766cfafaab9$var$webRTCAdapter.browserDetails.version || 0;
    }
    isUnifiedPlanSupported() {
      const browser = this.getBrowser();
      const version = $fb63e766cfafaab9$var$webRTCAdapter.browserDetails.version || 0;
      if (browser === "chrome" && version < this.minChromeVersion) return false;
      if (browser === "firefox" && version >= this.minFirefoxVersion) return true;
      if (!window.RTCRtpTransceiver || !("currentDirection" in RTCRtpTransceiver.prototype)) return false;
      let tempPc;
      let supported = false;
      try {
        tempPc = new RTCPeerConnection();
        tempPc.addTransceiver("audio");
        supported = true;
      } catch (e) {
      } finally {
        if (tempPc) tempPc.close();
      }
      return supported;
    }
    toString() {
      return "Supports:\n    browser:".concat(this.getBrowser(), "\n    version:").concat(this.getVersion(), "\n    isIOS:").concat(this.isIOS, "\n    isWebRTCSupported:").concat(this.isWebRTCSupported(), "\n    isBrowserSupported:").concat(this.isBrowserSupported(), "\n    isUnifiedPlanSupported:").concat(this.isUnifiedPlanSupported());
    }
    constructor() {
      this.isIOS = typeof navigator !== "undefined" ? [
        "iPad",
        "iPhone",
        "iPod"
      ].includes(navigator.platform) : false;
      this.supportedBrowsers = [
        "firefox",
        "chrome",
        "safari"
      ];
      this.minFirefoxVersion = 59;
      this.minChromeVersion = 72;
      this.minSafariVersion = 605;
    }
  }();
  var $9a84a32bf0bf36bb$export$f35f128fd59ea256 = (id) => {
    return !id || /^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(id);
  };
  var $0e5fd1585784c252$export$4e61f672936bec77 = () => Math.random().toString(36).slice(2);
  var $4f4134156c446392$var$DEFAULT_CONFIG = {
    iceServers: [
      {
        urls: "stun:stun.l.google.com:19302"
      },
      {
        urls: [
          "turn:eu-0.turn.peerjs.com:3478",
          "turn:us-0.turn.peerjs.com:3478"
        ],
        username: "peerjs",
        credential: "peerjsp"
      }
    ],
    sdpSemantics: "unified-plan"
  };
  var $4f4134156c446392$export$f8f26dd395d7e1bd = class extends (0, $fcbcc7538a6776d5$export$f1c5f4c9cb95390b) {
    noop() {
    }
    blobToArrayBuffer(blob, cb) {
      const fr = new FileReader();
      fr.onload = function(evt) {
        if (evt.target) cb(evt.target.result);
      };
      fr.readAsArrayBuffer(blob);
      return fr;
    }
    binaryStringToArrayBuffer(binary) {
      const byteArray = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) byteArray[i] = binary.charCodeAt(i) & 255;
      return byteArray.buffer;
    }
    isSecure() {
      return location.protocol === "https:";
    }
    constructor(...args) {
      super(...args);
      this.CLOUD_HOST = "0.peerjs.com";
      this.CLOUD_PORT = 443;
      this.chunkedBrowsers = {
        Chrome: 1,
        chrome: 1
      };
      this.defaultConfig = $4f4134156c446392$var$DEFAULT_CONFIG;
      this.browser = (0, $fb63e766cfafaab9$export$25be9502477c137d).getBrowser();
      this.browserVersion = (0, $fb63e766cfafaab9$export$25be9502477c137d).getVersion();
      this.pack = $0cfd7828ad59115f$export$2a703dbb0cb35339;
      this.unpack = $0cfd7828ad59115f$export$417857010dc9287f;
      this.supports = (function() {
        const supported = {
          browser: (0, $fb63e766cfafaab9$export$25be9502477c137d).isBrowserSupported(),
          webRTC: (0, $fb63e766cfafaab9$export$25be9502477c137d).isWebRTCSupported(),
          audioVideo: false,
          data: false,
          binaryBlob: false,
          reliable: false
        };
        if (!supported.webRTC) return supported;
        let pc;
        try {
          pc = new RTCPeerConnection($4f4134156c446392$var$DEFAULT_CONFIG);
          supported.audioVideo = true;
          let dc;
          try {
            dc = pc.createDataChannel("_PEERJSTEST", {
              ordered: true
            });
            supported.data = true;
            supported.reliable = !!dc.ordered;
            try {
              dc.binaryType = "blob";
              supported.binaryBlob = !(0, $fb63e766cfafaab9$export$25be9502477c137d).isIOS;
            } catch (e) {
            }
          } catch (e) {
          } finally {
            if (dc) dc.close();
          }
        } catch (e) {
        } finally {
          if (pc) pc.close();
        }
        return supported;
      })();
      this.validateId = (0, $9a84a32bf0bf36bb$export$f35f128fd59ea256);
      this.randomToken = (0, $0e5fd1585784c252$export$4e61f672936bec77);
    }
  };
  var $4f4134156c446392$export$7debb50ef11d5e0b = new $4f4134156c446392$export$f8f26dd395d7e1bd();
  var $257947e92926277a$var$LOG_PREFIX = "PeerJS: ";
  var $257947e92926277a$export$243e62d78d3b544d;
  (function(LogLevel) {
    LogLevel[LogLevel["Disabled"] = 0] = "Disabled";
    LogLevel[LogLevel["Errors"] = 1] = "Errors";
    LogLevel[LogLevel["Warnings"] = 2] = "Warnings";
    LogLevel[LogLevel["All"] = 3] = "All";
  })($257947e92926277a$export$243e62d78d3b544d || ($257947e92926277a$export$243e62d78d3b544d = {}));
  var $257947e92926277a$var$Logger = class {
    get logLevel() {
      return this._logLevel;
    }
    set logLevel(logLevel) {
      this._logLevel = logLevel;
    }
    log(...args) {
      if (this._logLevel >= 3) this._print(3, ...args);
    }
    warn(...args) {
      if (this._logLevel >= 2) this._print(2, ...args);
    }
    error(...args) {
      if (this._logLevel >= 1) this._print(1, ...args);
    }
    setLogFunction(fn) {
      this._print = fn;
    }
    _print(logLevel, ...rest) {
      const copy = [
        $257947e92926277a$var$LOG_PREFIX,
        ...rest
      ];
      for (const i in copy) if (copy[i] instanceof Error) copy[i] = "(" + copy[i].name + ") " + copy[i].message;
      if (logLevel >= 3) console.log(...copy);
      else if (logLevel >= 2) console.warn("WARNING", ...copy);
      else if (logLevel >= 1) console.error("ERROR", ...copy);
    }
    constructor() {
      this._logLevel = 0;
    }
  };
  var $257947e92926277a$export$2e2bcd8739ae039 = new $257947e92926277a$var$Logger();
  var $c4dcfd1d1ea86647$exports = {};
  var $c4dcfd1d1ea86647$var$has = Object.prototype.hasOwnProperty;
  var $c4dcfd1d1ea86647$var$prefix = "~";
  function $c4dcfd1d1ea86647$var$Events() {
  }
  if (Object.create) {
    $c4dcfd1d1ea86647$var$Events.prototype = /* @__PURE__ */ Object.create(null);
    if (!new $c4dcfd1d1ea86647$var$Events().__proto__) $c4dcfd1d1ea86647$var$prefix = false;
  }
  function $c4dcfd1d1ea86647$var$EE(fn, context, once2) {
    this.fn = fn;
    this.context = context;
    this.once = once2 || false;
  }
  function $c4dcfd1d1ea86647$var$addListener(emitter, event, fn, context, once2) {
    if (typeof fn !== "function") throw new TypeError("The listener must be a function");
    var listener = new $c4dcfd1d1ea86647$var$EE(fn, context || emitter, once2), evt = $c4dcfd1d1ea86647$var$prefix ? $c4dcfd1d1ea86647$var$prefix + event : event;
    if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
    else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
    else emitter._events[evt] = [
      emitter._events[evt],
      listener
    ];
    return emitter;
  }
  function $c4dcfd1d1ea86647$var$clearEvent(emitter, evt) {
    if (--emitter._eventsCount === 0) emitter._events = new $c4dcfd1d1ea86647$var$Events();
    else delete emitter._events[evt];
  }
  function $c4dcfd1d1ea86647$var$EventEmitter() {
    this._events = new $c4dcfd1d1ea86647$var$Events();
    this._eventsCount = 0;
  }
  $c4dcfd1d1ea86647$var$EventEmitter.prototype.eventNames = function eventNames() {
    var names = [], events, name;
    if (this._eventsCount === 0) return names;
    for (name in events = this._events) if ($c4dcfd1d1ea86647$var$has.call(events, name)) names.push($c4dcfd1d1ea86647$var$prefix ? name.slice(1) : name);
    if (Object.getOwnPropertySymbols) return names.concat(Object.getOwnPropertySymbols(events));
    return names;
  };
  $c4dcfd1d1ea86647$var$EventEmitter.prototype.listeners = function listeners(event) {
    var evt = $c4dcfd1d1ea86647$var$prefix ? $c4dcfd1d1ea86647$var$prefix + event : event, handlers = this._events[evt];
    if (!handlers) return [];
    if (handlers.fn) return [
      handlers.fn
    ];
    for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) ee[i] = handlers[i].fn;
    return ee;
  };
  $c4dcfd1d1ea86647$var$EventEmitter.prototype.listenerCount = function listenerCount(event) {
    var evt = $c4dcfd1d1ea86647$var$prefix ? $c4dcfd1d1ea86647$var$prefix + event : event, listeners2 = this._events[evt];
    if (!listeners2) return 0;
    if (listeners2.fn) return 1;
    return listeners2.length;
  };
  $c4dcfd1d1ea86647$var$EventEmitter.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
    var evt = $c4dcfd1d1ea86647$var$prefix ? $c4dcfd1d1ea86647$var$prefix + event : event;
    if (!this._events[evt]) return false;
    var listeners2 = this._events[evt], len = arguments.length, args, i;
    if (listeners2.fn) {
      if (listeners2.once) this.removeListener(event, listeners2.fn, void 0, true);
      switch (len) {
        case 1:
          return listeners2.fn.call(listeners2.context), true;
        case 2:
          return listeners2.fn.call(listeners2.context, a1), true;
        case 3:
          return listeners2.fn.call(listeners2.context, a1, a2), true;
        case 4:
          return listeners2.fn.call(listeners2.context, a1, a2, a3), true;
        case 5:
          return listeners2.fn.call(listeners2.context, a1, a2, a3, a4), true;
        case 6:
          return listeners2.fn.call(listeners2.context, a1, a2, a3, a4, a5), true;
      }
      for (i = 1, args = new Array(len - 1); i < len; i++) args[i - 1] = arguments[i];
      listeners2.fn.apply(listeners2.context, args);
    } else {
      var length = listeners2.length, j;
      for (i = 0; i < length; i++) {
        if (listeners2[i].once) this.removeListener(event, listeners2[i].fn, void 0, true);
        switch (len) {
          case 1:
            listeners2[i].fn.call(listeners2[i].context);
            break;
          case 2:
            listeners2[i].fn.call(listeners2[i].context, a1);
            break;
          case 3:
            listeners2[i].fn.call(listeners2[i].context, a1, a2);
            break;
          case 4:
            listeners2[i].fn.call(listeners2[i].context, a1, a2, a3);
            break;
          default:
            if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) args[j - 1] = arguments[j];
            listeners2[i].fn.apply(listeners2[i].context, args);
        }
      }
    }
    return true;
  };
  $c4dcfd1d1ea86647$var$EventEmitter.prototype.on = function on(event, fn, context) {
    return $c4dcfd1d1ea86647$var$addListener(this, event, fn, context, false);
  };
  $c4dcfd1d1ea86647$var$EventEmitter.prototype.once = function once(event, fn, context) {
    return $c4dcfd1d1ea86647$var$addListener(this, event, fn, context, true);
  };
  $c4dcfd1d1ea86647$var$EventEmitter.prototype.removeListener = function removeListener(event, fn, context, once2) {
    var evt = $c4dcfd1d1ea86647$var$prefix ? $c4dcfd1d1ea86647$var$prefix + event : event;
    if (!this._events[evt]) return this;
    if (!fn) {
      $c4dcfd1d1ea86647$var$clearEvent(this, evt);
      return this;
    }
    var listeners2 = this._events[evt];
    if (listeners2.fn) {
      if (listeners2.fn === fn && (!once2 || listeners2.once) && (!context || listeners2.context === context)) $c4dcfd1d1ea86647$var$clearEvent(this, evt);
    } else {
      for (var i = 0, events = [], length = listeners2.length; i < length; i++) if (listeners2[i].fn !== fn || once2 && !listeners2[i].once || context && listeners2[i].context !== context) events.push(listeners2[i]);
      if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
      else $c4dcfd1d1ea86647$var$clearEvent(this, evt);
    }
    return this;
  };
  $c4dcfd1d1ea86647$var$EventEmitter.prototype.removeAllListeners = function removeAllListeners(event) {
    var evt;
    if (event) {
      evt = $c4dcfd1d1ea86647$var$prefix ? $c4dcfd1d1ea86647$var$prefix + event : event;
      if (this._events[evt]) $c4dcfd1d1ea86647$var$clearEvent(this, evt);
    } else {
      this._events = new $c4dcfd1d1ea86647$var$Events();
      this._eventsCount = 0;
    }
    return this;
  };
  $c4dcfd1d1ea86647$var$EventEmitter.prototype.off = $c4dcfd1d1ea86647$var$EventEmitter.prototype.removeListener;
  $c4dcfd1d1ea86647$var$EventEmitter.prototype.addListener = $c4dcfd1d1ea86647$var$EventEmitter.prototype.on;
  $c4dcfd1d1ea86647$var$EventEmitter.prefixed = $c4dcfd1d1ea86647$var$prefix;
  $c4dcfd1d1ea86647$var$EventEmitter.EventEmitter = $c4dcfd1d1ea86647$var$EventEmitter;
  $c4dcfd1d1ea86647$exports = $c4dcfd1d1ea86647$var$EventEmitter;
  var $78455e22dea96b8c$exports = {};
  $parcel$export($78455e22dea96b8c$exports, "ConnectionType", () => $78455e22dea96b8c$export$3157d57b4135e3bc);
  $parcel$export($78455e22dea96b8c$exports, "PeerErrorType", () => $78455e22dea96b8c$export$9547aaa2e39030ff);
  $parcel$export($78455e22dea96b8c$exports, "BaseConnectionErrorType", () => $78455e22dea96b8c$export$7974935686149686);
  $parcel$export($78455e22dea96b8c$exports, "DataConnectionErrorType", () => $78455e22dea96b8c$export$49ae800c114df41d);
  $parcel$export($78455e22dea96b8c$exports, "SerializationType", () => $78455e22dea96b8c$export$89f507cf986a947);
  $parcel$export($78455e22dea96b8c$exports, "SocketEventType", () => $78455e22dea96b8c$export$3b5c4a4b6354f023);
  $parcel$export($78455e22dea96b8c$exports, "ServerMessageType", () => $78455e22dea96b8c$export$adb4a1754da6f10d);
  var $78455e22dea96b8c$export$3157d57b4135e3bc;
  (function(ConnectionType) {
    ConnectionType["Data"] = "data";
    ConnectionType["Media"] = "media";
  })($78455e22dea96b8c$export$3157d57b4135e3bc || ($78455e22dea96b8c$export$3157d57b4135e3bc = {}));
  var $78455e22dea96b8c$export$9547aaa2e39030ff;
  (function(PeerErrorType) {
    PeerErrorType["BrowserIncompatible"] = "browser-incompatible";
    PeerErrorType["Disconnected"] = "disconnected";
    PeerErrorType["InvalidID"] = "invalid-id";
    PeerErrorType["InvalidKey"] = "invalid-key";
    PeerErrorType["Network"] = "network";
    PeerErrorType["PeerUnavailable"] = "peer-unavailable";
    PeerErrorType["SslUnavailable"] = "ssl-unavailable";
    PeerErrorType["ServerError"] = "server-error";
    PeerErrorType["SocketError"] = "socket-error";
    PeerErrorType["SocketClosed"] = "socket-closed";
    PeerErrorType["UnavailableID"] = "unavailable-id";
    PeerErrorType["WebRTC"] = "webrtc";
  })($78455e22dea96b8c$export$9547aaa2e39030ff || ($78455e22dea96b8c$export$9547aaa2e39030ff = {}));
  var $78455e22dea96b8c$export$7974935686149686;
  (function(BaseConnectionErrorType) {
    BaseConnectionErrorType["NegotiationFailed"] = "negotiation-failed";
    BaseConnectionErrorType["ConnectionClosed"] = "connection-closed";
  })($78455e22dea96b8c$export$7974935686149686 || ($78455e22dea96b8c$export$7974935686149686 = {}));
  var $78455e22dea96b8c$export$49ae800c114df41d;
  (function(DataConnectionErrorType) {
    DataConnectionErrorType["NotOpenYet"] = "not-open-yet";
    DataConnectionErrorType["MessageToBig"] = "message-too-big";
  })($78455e22dea96b8c$export$49ae800c114df41d || ($78455e22dea96b8c$export$49ae800c114df41d = {}));
  var $78455e22dea96b8c$export$89f507cf986a947;
  (function(SerializationType) {
    SerializationType["Binary"] = "binary";
    SerializationType["BinaryUTF8"] = "binary-utf8";
    SerializationType["JSON"] = "json";
    SerializationType["None"] = "raw";
  })($78455e22dea96b8c$export$89f507cf986a947 || ($78455e22dea96b8c$export$89f507cf986a947 = {}));
  var $78455e22dea96b8c$export$3b5c4a4b6354f023;
  (function(SocketEventType) {
    SocketEventType["Message"] = "message";
    SocketEventType["Disconnected"] = "disconnected";
    SocketEventType["Error"] = "error";
    SocketEventType["Close"] = "close";
  })($78455e22dea96b8c$export$3b5c4a4b6354f023 || ($78455e22dea96b8c$export$3b5c4a4b6354f023 = {}));
  var $78455e22dea96b8c$export$adb4a1754da6f10d;
  (function(ServerMessageType) {
    ServerMessageType["Heartbeat"] = "HEARTBEAT";
    ServerMessageType["Candidate"] = "CANDIDATE";
    ServerMessageType["Offer"] = "OFFER";
    ServerMessageType["Answer"] = "ANSWER";
    ServerMessageType["Open"] = "OPEN";
    ServerMessageType["Error"] = "ERROR";
    ServerMessageType["IdTaken"] = "ID-TAKEN";
    ServerMessageType["InvalidKey"] = "INVALID-KEY";
    ServerMessageType["Leave"] = "LEAVE";
    ServerMessageType["Expire"] = "EXPIRE";
  })($78455e22dea96b8c$export$adb4a1754da6f10d || ($78455e22dea96b8c$export$adb4a1754da6f10d = {}));
  var $f5f881ec4575f1fc$exports = {};
  $f5f881ec4575f1fc$exports = JSON.parse('{"name":"peerjs","version":"1.5.4","keywords":["peerjs","webrtc","p2p","rtc"],"description":"PeerJS client","homepage":"https://peerjs.com","bugs":{"url":"https://github.com/peers/peerjs/issues"},"repository":{"type":"git","url":"https://github.com/peers/peerjs"},"license":"MIT","contributors":["Michelle Bu <michelle@michellebu.com>","afrokick <devbyru@gmail.com>","ericz <really.ez@gmail.com>","Jairo <kidandcat@gmail.com>","Jonas Gloning <34194370+jonasgloning@users.noreply.github.com>","Jairo Caro-Accino Viciana <jairo@galax.be>","Carlos Caballero <carlos.caballero.gonzalez@gmail.com>","hc <hheennrryy@gmail.com>","Muhammad Asif <capripio@gmail.com>","PrashoonB <prashoonbhattacharjee@gmail.com>","Harsh Bardhan Mishra <47351025+HarshCasper@users.noreply.github.com>","akotynski <aleksanderkotbury@gmail.com>","lmb <i@lmb.io>","Jairooo <jairocaro@msn.com>","Moritz St\xFCckler <moritz.stueckler@gmail.com>","Simon <crydotsnakegithub@gmail.com>","Denis Lukov <denismassters@gmail.com>","Philipp Hancke <fippo@andyet.net>","Hans Oksendahl <hansoksendahl@gmail.com>","Jess <jessachandler@gmail.com>","khankuan <khankuan@gmail.com>","DUODVK <kurmanov.work@gmail.com>","XiZhao <kwang1imsa@gmail.com>","Matthias Lohr <matthias@lohr.me>","=frank tree <=frnktrb@googlemail.com>","Andre Eckardt <aeckardt@outlook.com>","Chris Cowan <agentme49@gmail.com>","Alex Chuev <alex@chuev.com>","alxnull <alxnull@e.mail.de>","Yemel Jardi <angel.jardi@gmail.com>","Ben Parnell <benjaminparnell.94@gmail.com>","Benny Lichtner <bennlich@gmail.com>","fresheneesz <bitetrudpublic@gmail.com>","bob.barstead@exaptive.com <bob.barstead@exaptive.com>","chandika <chandika@gmail.com>","emersion <contact@emersion.fr>","Christopher Van <cvan@users.noreply.github.com>","eddieherm <edhermoso@gmail.com>","Eduardo Pinho <enet4mikeenet@gmail.com>","Evandro Zanatta <ezanatta@tray.net.br>","Gardner Bickford <gardner@users.noreply.github.com>","Gian Luca <gianluca.cecchi@cynny.com>","PatrickJS <github@gdi2290.com>","jonnyf <github@jonathanfoss.co.uk>","Hizkia Felix <hizkifw@gmail.com>","Hristo Oskov <hristo.oskov@gmail.com>","Isaac Madwed <i.madwed@gmail.com>","Ilya Konanykhin <ilya.konanykhin@gmail.com>","jasonbarry <jasbarry@me.com>","Jonathan Burke <jonathan.burke.1311@googlemail.com>","Josh Hamit <josh.hamit@gmail.com>","Jordan Austin <jrax86@gmail.com>","Joel Wetzell <jwetzell@yahoo.com>","xizhao <kevin.wang@cloudera.com>","Alberto Torres <kungfoobar@gmail.com>","Jonathan Mayol <mayoljonathan@gmail.com>","Jefferson Felix <me@jsfelix.dev>","Rolf Erik Lekang <me@rolflekang.com>","Kevin Mai-Husan Chia <mhchia@users.noreply.github.com>","Pepijn de Vos <pepijndevos@gmail.com>","JooYoung <qkdlql@naver.com>","Tobias Speicher <rootcommander@gmail.com>","Steve Blaurock <sblaurock@gmail.com>","Kyrylo Shegeda <shegeda@ualberta.ca>","Diwank Singh Tomer <singh@diwank.name>","So\u0308ren Balko <Soeren.Balko@gmail.com>","Arpit Solanki <solankiarpit1997@gmail.com>","Yuki Ito <yuki@gnnk.net>","Artur Zayats <zag2art@gmail.com>"],"funding":{"type":"opencollective","url":"https://opencollective.com/peer"},"collective":{"type":"opencollective","url":"https://opencollective.com/peer"},"files":["dist/*"],"sideEffects":["lib/global.ts","lib/supports.ts"],"main":"dist/bundler.cjs","module":"dist/bundler.mjs","browser-minified":"dist/peerjs.min.js","browser-unminified":"dist/peerjs.js","browser-minified-msgpack":"dist/serializer.msgpack.mjs","types":"dist/types.d.ts","engines":{"node":">= 14"},"targets":{"types":{"source":"lib/exports.ts"},"main":{"source":"lib/exports.ts","sourceMap":{"inlineSources":true}},"module":{"source":"lib/exports.ts","includeNodeModules":["eventemitter3"],"sourceMap":{"inlineSources":true}},"browser-minified":{"context":"browser","outputFormat":"global","optimize":true,"engines":{"browsers":"chrome >= 83, edge >= 83, firefox >= 80, safari >= 15"},"source":"lib/global.ts"},"browser-unminified":{"context":"browser","outputFormat":"global","optimize":false,"engines":{"browsers":"chrome >= 83, edge >= 83, firefox >= 80, safari >= 15"},"source":"lib/global.ts"},"browser-minified-msgpack":{"context":"browser","outputFormat":"esmodule","isLibrary":true,"optimize":true,"engines":{"browsers":"chrome >= 83, edge >= 83, firefox >= 102, safari >= 15"},"source":"lib/dataconnection/StreamConnection/MsgPack.ts"}},"scripts":{"contributors":"git-authors-cli --print=false && prettier --write package.json && git add package.json package-lock.json && git commit -m \\"chore(contributors): update and sort contributors list\\"","check":"tsc --noEmit && tsc -p e2e/tsconfig.json --noEmit","watch":"parcel watch","build":"rm -rf dist && parcel build","prepublishOnly":"npm run build","test":"jest","test:watch":"jest --watch","coverage":"jest --coverage --collectCoverageFrom=\\"./lib/**\\"","format":"prettier --write .","format:check":"prettier --check .","semantic-release":"semantic-release","e2e":"wdio run e2e/wdio.local.conf.ts","e2e:bstack":"wdio run e2e/wdio.bstack.conf.ts"},"devDependencies":{"@parcel/config-default":"^2.9.3","@parcel/packager-ts":"^2.9.3","@parcel/transformer-typescript-tsc":"^2.9.3","@parcel/transformer-typescript-types":"^2.9.3","@semantic-release/changelog":"^6.0.1","@semantic-release/git":"^10.0.1","@swc/core":"^1.3.27","@swc/jest":"^0.2.24","@types/jasmine":"^4.3.4","@wdio/browserstack-service":"^8.11.2","@wdio/cli":"^8.11.2","@wdio/globals":"^8.11.2","@wdio/jasmine-framework":"^8.11.2","@wdio/local-runner":"^8.11.2","@wdio/spec-reporter":"^8.11.2","@wdio/types":"^8.10.4","http-server":"^14.1.1","jest":"^29.3.1","jest-environment-jsdom":"^29.3.1","mock-socket":"^9.0.0","parcel":"^2.9.3","prettier":"^3.0.0","semantic-release":"^21.0.0","ts-node":"^10.9.1","typescript":"^5.0.0","wdio-geckodriver-service":"^5.0.1"},"dependencies":{"@msgpack/msgpack":"^2.8.0","eventemitter3":"^4.0.7","peerjs-js-binarypack":"^2.1.0","webrtc-adapter":"^9.0.0"},"alias":{"process":false,"buffer":false}}');
  var $8f5bfa60836d261d$export$4798917dbf149b79 = class extends (0, $c4dcfd1d1ea86647$exports.EventEmitter) {
    constructor(secure, host2, port, path, key, pingInterval = 5e3) {
      super();
      this.pingInterval = pingInterval;
      this._disconnected = true;
      this._messagesQueue = [];
      const wsProtocol = secure ? "wss://" : "ws://";
      this._baseUrl = wsProtocol + host2 + ":" + port + path + "peerjs?key=" + key;
    }
    start(id, token) {
      this._id = id;
      const wsUrl = "".concat(this._baseUrl, "&id=").concat(id, "&token=").concat(token);
      if (!!this._socket || !this._disconnected) return;
      this._socket = new WebSocket(wsUrl + "&version=" + (0, $f5f881ec4575f1fc$exports.version));
      this._disconnected = false;
      this._socket.onmessage = (event) => {
        let data;
        try {
          data = JSON.parse(event.data);
          (0, $257947e92926277a$export$2e2bcd8739ae039).log("Server message received:", data);
        } catch (e) {
          (0, $257947e92926277a$export$2e2bcd8739ae039).log("Invalid server message", event.data);
          return;
        }
        this.emit((0, $78455e22dea96b8c$export$3b5c4a4b6354f023).Message, data);
      };
      this._socket.onclose = (event) => {
        if (this._disconnected) return;
        (0, $257947e92926277a$export$2e2bcd8739ae039).log("Socket closed.", event);
        this._cleanup();
        this._disconnected = true;
        this.emit((0, $78455e22dea96b8c$export$3b5c4a4b6354f023).Disconnected);
      };
      this._socket.onopen = () => {
        if (this._disconnected) return;
        this._sendQueuedMessages();
        (0, $257947e92926277a$export$2e2bcd8739ae039).log("Socket open");
        this._scheduleHeartbeat();
      };
    }
    _scheduleHeartbeat() {
      this._wsPingTimer = setTimeout(() => {
        this._sendHeartbeat();
      }, this.pingInterval);
    }
    _sendHeartbeat() {
      if (!this._wsOpen()) {
        (0, $257947e92926277a$export$2e2bcd8739ae039).log("Cannot send heartbeat, because socket closed");
        return;
      }
      const message = JSON.stringify({
        type: (0, $78455e22dea96b8c$export$adb4a1754da6f10d).Heartbeat
      });
      this._socket.send(message);
      this._scheduleHeartbeat();
    }
    /** Is the websocket currently open? */
    _wsOpen() {
      return !!this._socket && this._socket.readyState === 1;
    }
    /** Send queued messages. */
    _sendQueuedMessages() {
      const copiedQueue = [
        ...this._messagesQueue
      ];
      this._messagesQueue = [];
      for (const message of copiedQueue) this.send(message);
    }
    /** Exposed send for DC & Peer. */
    send(data) {
      if (this._disconnected) return;
      if (!this._id) {
        this._messagesQueue.push(data);
        return;
      }
      if (!data.type) {
        this.emit((0, $78455e22dea96b8c$export$3b5c4a4b6354f023).Error, "Invalid message");
        return;
      }
      if (!this._wsOpen()) return;
      const message = JSON.stringify(data);
      this._socket.send(message);
    }
    close() {
      if (this._disconnected) return;
      this._cleanup();
      this._disconnected = true;
    }
    _cleanup() {
      if (this._socket) {
        this._socket.onopen = this._socket.onmessage = this._socket.onclose = null;
        this._socket.close();
        this._socket = void 0;
      }
      clearTimeout(this._wsPingTimer);
    }
  };
  var $b82fb8fc0514bfc1$export$89e6bb5ad64bf4a = class {
    constructor(connection) {
      this.connection = connection;
    }
    /** Returns a PeerConnection object set up correctly (for data, media). */
    startConnection(options) {
      const peerConnection = this._startPeerConnection();
      this.connection.peerConnection = peerConnection;
      if (this.connection.type === (0, $78455e22dea96b8c$export$3157d57b4135e3bc).Media && options._stream) this._addTracksToConnection(options._stream, peerConnection);
      if (options.originator) {
        const dataConnection = this.connection;
        const config = {
          ordered: !!options.reliable
        };
        const dataChannel = peerConnection.createDataChannel(dataConnection.label, config);
        dataConnection._initializeDataChannel(dataChannel);
        this._makeOffer();
      } else this.handleSDP("OFFER", options.sdp);
    }
    /** Start a PC. */
    _startPeerConnection() {
      (0, $257947e92926277a$export$2e2bcd8739ae039).log("Creating RTCPeerConnection.");
      const peerConnection = new RTCPeerConnection(this.connection.provider.options.config);
      this._setupListeners(peerConnection);
      return peerConnection;
    }
    /** Set up various WebRTC listeners. */
    _setupListeners(peerConnection) {
      const peerId = this.connection.peer;
      const connectionId = this.connection.connectionId;
      const connectionType = this.connection.type;
      const provider = this.connection.provider;
      (0, $257947e92926277a$export$2e2bcd8739ae039).log("Listening for ICE candidates.");
      peerConnection.onicecandidate = (evt) => {
        if (!evt.candidate || !evt.candidate.candidate) return;
        (0, $257947e92926277a$export$2e2bcd8739ae039).log("Received ICE candidates for ".concat(peerId, ":"), evt.candidate);
        provider.socket.send({
          type: (0, $78455e22dea96b8c$export$adb4a1754da6f10d).Candidate,
          payload: {
            candidate: evt.candidate,
            type: connectionType,
            connectionId
          },
          dst: peerId
        });
      };
      peerConnection.oniceconnectionstatechange = () => {
        switch (peerConnection.iceConnectionState) {
          case "failed":
            (0, $257947e92926277a$export$2e2bcd8739ae039).log("iceConnectionState is failed, closing connections to " + peerId);
            this.connection.emitError((0, $78455e22dea96b8c$export$7974935686149686).NegotiationFailed, "Negotiation of connection to " + peerId + " failed.");
            this.connection.close();
            break;
          case "closed":
            (0, $257947e92926277a$export$2e2bcd8739ae039).log("iceConnectionState is closed, closing connections to " + peerId);
            this.connection.emitError((0, $78455e22dea96b8c$export$7974935686149686).ConnectionClosed, "Connection to " + peerId + " closed.");
            this.connection.close();
            break;
          case "disconnected":
            (0, $257947e92926277a$export$2e2bcd8739ae039).log("iceConnectionState changed to disconnected on the connection with " + peerId);
            break;
          case "completed":
            peerConnection.onicecandidate = () => {
            };
            break;
        }
        this.connection.emit("iceStateChanged", peerConnection.iceConnectionState);
      };
      (0, $257947e92926277a$export$2e2bcd8739ae039).log("Listening for data channel");
      peerConnection.ondatachannel = (evt) => {
        (0, $257947e92926277a$export$2e2bcd8739ae039).log("Received data channel");
        const dataChannel = evt.channel;
        const connection = provider.getConnection(peerId, connectionId);
        connection._initializeDataChannel(dataChannel);
      };
      (0, $257947e92926277a$export$2e2bcd8739ae039).log("Listening for remote stream");
      peerConnection.ontrack = (evt) => {
        (0, $257947e92926277a$export$2e2bcd8739ae039).log("Received remote stream");
        const stream = evt.streams[0];
        const connection = provider.getConnection(peerId, connectionId);
        if (connection.type === (0, $78455e22dea96b8c$export$3157d57b4135e3bc).Media) {
          const mediaConnection = connection;
          this._addStreamToMediaConnection(stream, mediaConnection);
        }
      };
    }
    cleanup() {
      (0, $257947e92926277a$export$2e2bcd8739ae039).log("Cleaning up PeerConnection to " + this.connection.peer);
      const peerConnection = this.connection.peerConnection;
      if (!peerConnection) return;
      this.connection.peerConnection = null;
      peerConnection.onicecandidate = peerConnection.oniceconnectionstatechange = peerConnection.ondatachannel = peerConnection.ontrack = () => {
      };
      const peerConnectionNotClosed = peerConnection.signalingState !== "closed";
      let dataChannelNotClosed = false;
      const dataChannel = this.connection.dataChannel;
      if (dataChannel) dataChannelNotClosed = !!dataChannel.readyState && dataChannel.readyState !== "closed";
      if (peerConnectionNotClosed || dataChannelNotClosed) peerConnection.close();
    }
    _makeOffer() {
      return __async(this, null, function* () {
        const peerConnection = this.connection.peerConnection;
        const provider = this.connection.provider;
        try {
          const offer = yield peerConnection.createOffer(this.connection.options.constraints);
          (0, $257947e92926277a$export$2e2bcd8739ae039).log("Created offer.");
          if (this.connection.options.sdpTransform && typeof this.connection.options.sdpTransform === "function") offer.sdp = this.connection.options.sdpTransform(offer.sdp) || offer.sdp;
          try {
            yield peerConnection.setLocalDescription(offer);
            (0, $257947e92926277a$export$2e2bcd8739ae039).log("Set localDescription:", offer, "for:".concat(this.connection.peer));
            let payload = {
              sdp: offer,
              type: this.connection.type,
              connectionId: this.connection.connectionId,
              metadata: this.connection.metadata
            };
            if (this.connection.type === (0, $78455e22dea96b8c$export$3157d57b4135e3bc).Data) {
              const dataConnection = this.connection;
              payload = __spreadProps(__spreadValues({}, payload), {
                label: dataConnection.label,
                reliable: dataConnection.reliable,
                serialization: dataConnection.serialization
              });
            }
            provider.socket.send({
              type: (0, $78455e22dea96b8c$export$adb4a1754da6f10d).Offer,
              payload,
              dst: this.connection.peer
            });
          } catch (err) {
            if (err != "OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer") {
              provider.emitError((0, $78455e22dea96b8c$export$9547aaa2e39030ff).WebRTC, err);
              (0, $257947e92926277a$export$2e2bcd8739ae039).log("Failed to setLocalDescription, ", err);
            }
          }
        } catch (err_1) {
          provider.emitError((0, $78455e22dea96b8c$export$9547aaa2e39030ff).WebRTC, err_1);
          (0, $257947e92926277a$export$2e2bcd8739ae039).log("Failed to createOffer, ", err_1);
        }
      });
    }
    _makeAnswer() {
      return __async(this, null, function* () {
        const peerConnection = this.connection.peerConnection;
        const provider = this.connection.provider;
        try {
          const answer = yield peerConnection.createAnswer();
          (0, $257947e92926277a$export$2e2bcd8739ae039).log("Created answer.");
          if (this.connection.options.sdpTransform && typeof this.connection.options.sdpTransform === "function") answer.sdp = this.connection.options.sdpTransform(answer.sdp) || answer.sdp;
          try {
            yield peerConnection.setLocalDescription(answer);
            (0, $257947e92926277a$export$2e2bcd8739ae039).log("Set localDescription:", answer, "for:".concat(this.connection.peer));
            provider.socket.send({
              type: (0, $78455e22dea96b8c$export$adb4a1754da6f10d).Answer,
              payload: {
                sdp: answer,
                type: this.connection.type,
                connectionId: this.connection.connectionId
              },
              dst: this.connection.peer
            });
          } catch (err) {
            provider.emitError((0, $78455e22dea96b8c$export$9547aaa2e39030ff).WebRTC, err);
            (0, $257947e92926277a$export$2e2bcd8739ae039).log("Failed to setLocalDescription, ", err);
          }
        } catch (err_1) {
          provider.emitError((0, $78455e22dea96b8c$export$9547aaa2e39030ff).WebRTC, err_1);
          (0, $257947e92926277a$export$2e2bcd8739ae039).log("Failed to create answer, ", err_1);
        }
      });
    }
    /** Handle an SDP. */
    handleSDP(type, sdp2) {
      return __async(this, null, function* () {
        sdp2 = new RTCSessionDescription(sdp2);
        const peerConnection = this.connection.peerConnection;
        const provider = this.connection.provider;
        (0, $257947e92926277a$export$2e2bcd8739ae039).log("Setting remote description", sdp2);
        const self = this;
        try {
          yield peerConnection.setRemoteDescription(sdp2);
          (0, $257947e92926277a$export$2e2bcd8739ae039).log("Set remoteDescription:".concat(type, " for:").concat(this.connection.peer));
          if (type === "OFFER") yield self._makeAnswer();
        } catch (err) {
          provider.emitError((0, $78455e22dea96b8c$export$9547aaa2e39030ff).WebRTC, err);
          (0, $257947e92926277a$export$2e2bcd8739ae039).log("Failed to setRemoteDescription, ", err);
        }
      });
    }
    /** Handle a candidate. */
    handleCandidate(ice) {
      return __async(this, null, function* () {
        (0, $257947e92926277a$export$2e2bcd8739ae039).log("handleCandidate:", ice);
        try {
          yield this.connection.peerConnection.addIceCandidate(ice);
          (0, $257947e92926277a$export$2e2bcd8739ae039).log("Added ICE candidate for:".concat(this.connection.peer));
        } catch (err) {
          this.connection.provider.emitError((0, $78455e22dea96b8c$export$9547aaa2e39030ff).WebRTC, err);
          (0, $257947e92926277a$export$2e2bcd8739ae039).log("Failed to handleCandidate, ", err);
        }
      });
    }
    _addTracksToConnection(stream, peerConnection) {
      (0, $257947e92926277a$export$2e2bcd8739ae039).log("add tracks from stream ".concat(stream.id, " to peer connection"));
      if (!peerConnection.addTrack) return (0, $257947e92926277a$export$2e2bcd8739ae039).error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");
      stream.getTracks().forEach((track) => {
        peerConnection.addTrack(track, stream);
      });
    }
    _addStreamToMediaConnection(stream, mediaConnection) {
      (0, $257947e92926277a$export$2e2bcd8739ae039).log("add stream ".concat(stream.id, " to media connection ").concat(mediaConnection.connectionId));
      mediaConnection.addStream(stream);
    }
  };
  var $23779d1881157a18$export$6a678e589c8a4542 = class extends (0, $c4dcfd1d1ea86647$exports.EventEmitter) {
    /**
    * Emits a typed error message.
    *
    * @internal
    */
    emitError(type, err) {
      (0, $257947e92926277a$export$2e2bcd8739ae039).error("Error:", err);
      this.emit("error", new $23779d1881157a18$export$98871882f492de82("".concat(type), err));
    }
  };
  var $23779d1881157a18$export$98871882f492de82 = class extends Error {
    /**
    * @internal
    */
    constructor(type, err) {
      if (typeof err === "string") super(err);
      else {
        super();
        Object.assign(this, err);
      }
      this.type = type;
    }
  };
  var $5045192fc6d387ba$export$23a2a68283c24d80 = class extends (0, $23779d1881157a18$export$6a678e589c8a4542) {
    /**
    * Whether the media connection is active (e.g. your call has been answered).
    * You can check this if you want to set a maximum wait time for a one-sided call.
    */
    get open() {
      return this._open;
    }
    constructor(peer, provider, options) {
      super();
      this.peer = peer;
      this.provider = provider;
      this.options = options;
      this._open = false;
      this.metadata = options.metadata;
    }
  };
  var __;
  var _$5c1d08c7c57da9a3$export$4a84e95a2324ac29 = class _$5c1d08c7c57da9a3$export$4a84e95a2324ac29 extends (0, $5045192fc6d387ba$export$23a2a68283c24d80) {
    /**
    * For media connections, this is always 'media'.
    */
    get type() {
      return (0, $78455e22dea96b8c$export$3157d57b4135e3bc).Media;
    }
    get localStream() {
      return this._localStream;
    }
    get remoteStream() {
      return this._remoteStream;
    }
    constructor(peerId, provider, options) {
      super(peerId, provider, options);
      this._localStream = this.options._stream;
      this.connectionId = this.options.connectionId || _$5c1d08c7c57da9a3$export$4a84e95a2324ac29.ID_PREFIX + (0, $4f4134156c446392$export$7debb50ef11d5e0b).randomToken();
      this._negotiator = new (0, $b82fb8fc0514bfc1$export$89e6bb5ad64bf4a)(this);
      if (this._localStream) this._negotiator.startConnection({
        _stream: this._localStream,
        originator: true
      });
    }
    /** Called by the Negotiator when the DataChannel is ready. */
    _initializeDataChannel(dc) {
      this.dataChannel = dc;
      this.dataChannel.onopen = () => {
        (0, $257947e92926277a$export$2e2bcd8739ae039).log("DC#".concat(this.connectionId, " dc connection success"));
        this.emit("willCloseOnRemote");
      };
      this.dataChannel.onclose = () => {
        (0, $257947e92926277a$export$2e2bcd8739ae039).log("DC#".concat(this.connectionId, " dc closed for:"), this.peer);
        this.close();
      };
    }
    addStream(remoteStream) {
      (0, $257947e92926277a$export$2e2bcd8739ae039).log("Receiving stream", remoteStream);
      this._remoteStream = remoteStream;
      super.emit("stream", remoteStream);
    }
    /**
    * @internal
    */
    handleMessage(message) {
      const type = message.type;
      const payload = message.payload;
      switch (message.type) {
        case (0, $78455e22dea96b8c$export$adb4a1754da6f10d).Answer:
          this._negotiator.handleSDP(type, payload.sdp);
          this._open = true;
          break;
        case (0, $78455e22dea96b8c$export$adb4a1754da6f10d).Candidate:
          this._negotiator.handleCandidate(payload.candidate);
          break;
        default:
          (0, $257947e92926277a$export$2e2bcd8739ae039).warn("Unrecognized message type:".concat(type, " from peer:").concat(this.peer));
          break;
      }
    }
    /**
         * When receiving a {@apilink PeerEvents | `call`} event on a peer, you can call
         * `answer` on the media connection provided by the callback to accept the call
         * and optionally send your own media stream.
    
         *
         * @param stream A WebRTC media stream.
         * @param options
         * @returns
         */
    answer(stream, options = {}) {
      if (this._localStream) {
        (0, $257947e92926277a$export$2e2bcd8739ae039).warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");
        return;
      }
      this._localStream = stream;
      if (options && options.sdpTransform) this.options.sdpTransform = options.sdpTransform;
      this._negotiator.startConnection(__spreadProps(__spreadValues({}, this.options._payload), {
        _stream: stream
      }));
      const messages = this.provider._getMessages(this.connectionId);
      for (const message of messages) this.handleMessage(message);
      this._open = true;
    }
    /**
    * Exposed functionality for users.
    */
    /**
    * Closes the media connection.
    */
    close() {
      if (this._negotiator) {
        this._negotiator.cleanup();
        this._negotiator = null;
      }
      this._localStream = null;
      this._remoteStream = null;
      if (this.provider) {
        this.provider._removeConnection(this);
        this.provider = null;
      }
      if (this.options && this.options._stream) this.options._stream = null;
      if (!this.open) return;
      this._open = false;
      super.emit("close");
    }
  };
  __ = new WeakMap();
  __privateAdd(_$5c1d08c7c57da9a3$export$4a84e95a2324ac29, __, _$5c1d08c7c57da9a3$export$4a84e95a2324ac29.ID_PREFIX = "mc_");
  var $5c1d08c7c57da9a3$export$4a84e95a2324ac29 = _$5c1d08c7c57da9a3$export$4a84e95a2324ac29;
  var $abf266641927cd89$export$2c4e825dc9120f87 = class {
    constructor(_options) {
      this._options = _options;
    }
    _buildRequest(method) {
      const protocol = this._options.secure ? "https" : "http";
      const { host: host2, port, path, key } = this._options;
      const url = new URL("".concat(protocol, "://").concat(host2, ":").concat(port).concat(path).concat(key, "/").concat(method));
      url.searchParams.set("ts", "".concat(Date.now()).concat(Math.random()));
      url.searchParams.set("version", (0, $f5f881ec4575f1fc$exports.version));
      return fetch(url.href, {
        referrerPolicy: this._options.referrerPolicy
      });
    }
    /** Get a unique ID from the server via XHR and initialize with it. */
    retrieveId() {
      return __async(this, null, function* () {
        try {
          const response = yield this._buildRequest("id");
          if (response.status !== 200) throw new Error("Error. Status:".concat(response.status));
          return response.text();
        } catch (error) {
          (0, $257947e92926277a$export$2e2bcd8739ae039).error("Error retrieving ID", error);
          let pathError = "";
          if (this._options.path === "/" && this._options.host !== (0, $4f4134156c446392$export$7debb50ef11d5e0b).CLOUD_HOST) pathError = " If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer.";
          throw new Error("Could not get an ID from the server." + pathError);
        }
      });
    }
    /** @deprecated */
    listAllPeers() {
      return __async(this, null, function* () {
        try {
          const response = yield this._buildRequest("peers");
          if (response.status !== 200) {
            if (response.status === 401) {
              let helpfulError = "";
              if (this._options.host === (0, $4f4134156c446392$export$7debb50ef11d5e0b).CLOUD_HOST) helpfulError = "It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.";
              else helpfulError = "You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.";
              throw new Error("It doesn't look like you have permission to list peers IDs. " + helpfulError);
            }
            throw new Error("Error. Status:".concat(response.status));
          }
          return response.json();
        } catch (error) {
          (0, $257947e92926277a$export$2e2bcd8739ae039).error("Error retrieving list peers", error);
          throw new Error("Could not get list peers from the server." + error);
        }
      });
    }
  };
  var __2, __22;
  var _$6366c4ca161bc297$export$d365f7ad9d7df9c9 = class _$6366c4ca161bc297$export$d365f7ad9d7df9c9 extends (0, $5045192fc6d387ba$export$23a2a68283c24d80) {
    get type() {
      return (0, $78455e22dea96b8c$export$3157d57b4135e3bc).Data;
    }
    constructor(peerId, provider, options) {
      super(peerId, provider, options);
      this.connectionId = this.options.connectionId || _$6366c4ca161bc297$export$d365f7ad9d7df9c9.ID_PREFIX + (0, $0e5fd1585784c252$export$4e61f672936bec77)();
      this.label = this.options.label || this.connectionId;
      this.reliable = !!this.options.reliable;
      this._negotiator = new (0, $b82fb8fc0514bfc1$export$89e6bb5ad64bf4a)(this);
      this._negotiator.startConnection(this.options._payload || {
        originator: true,
        reliable: this.reliable
      });
    }
    /** Called by the Negotiator when the DataChannel is ready. */
    _initializeDataChannel(dc) {
      this.dataChannel = dc;
      this.dataChannel.onopen = () => {
        (0, $257947e92926277a$export$2e2bcd8739ae039).log("DC#".concat(this.connectionId, " dc connection success"));
        this._open = true;
        this.emit("open");
      };
      this.dataChannel.onmessage = (e) => {
        (0, $257947e92926277a$export$2e2bcd8739ae039).log("DC#".concat(this.connectionId, " dc onmessage:"), e.data);
      };
      this.dataChannel.onclose = () => {
        (0, $257947e92926277a$export$2e2bcd8739ae039).log("DC#".concat(this.connectionId, " dc closed for:"), this.peer);
        this.close();
      };
    }
    /**
    * Exposed functionality for users.
    */
    /** Allows user to close connection. */
    close(options) {
      if (options == null ? void 0 : options.flush) {
        this.send({
          __peerData: {
            type: "close"
          }
        });
        return;
      }
      if (this._negotiator) {
        this._negotiator.cleanup();
        this._negotiator = null;
      }
      if (this.provider) {
        this.provider._removeConnection(this);
        this.provider = null;
      }
      if (this.dataChannel) {
        this.dataChannel.onopen = null;
        this.dataChannel.onmessage = null;
        this.dataChannel.onclose = null;
        this.dataChannel = null;
      }
      if (!this.open) return;
      this._open = false;
      super.emit("close");
    }
    /** Allows user to send data. */
    send(data, chunked = false) {
      if (!this.open) {
        this.emitError((0, $78455e22dea96b8c$export$49ae800c114df41d).NotOpenYet, "Connection is not open. You should listen for the `open` event before sending messages.");
        return;
      }
      return this._send(data, chunked);
    }
    handleMessage(message) {
      return __async(this, null, function* () {
        const payload = message.payload;
        switch (message.type) {
          case (0, $78455e22dea96b8c$export$adb4a1754da6f10d).Answer:
            yield this._negotiator.handleSDP(message.type, payload.sdp);
            break;
          case (0, $78455e22dea96b8c$export$adb4a1754da6f10d).Candidate:
            yield this._negotiator.handleCandidate(payload.candidate);
            break;
          default:
            (0, $257947e92926277a$export$2e2bcd8739ae039).warn("Unrecognized message type:", message.type, "from peer:", this.peer);
            break;
        }
      });
    }
  };
  __2 = new WeakMap();
  __22 = new WeakMap();
  __privateAdd(_$6366c4ca161bc297$export$d365f7ad9d7df9c9, __2, _$6366c4ca161bc297$export$d365f7ad9d7df9c9.ID_PREFIX = "dc_");
  __privateAdd(_$6366c4ca161bc297$export$d365f7ad9d7df9c9, __22, _$6366c4ca161bc297$export$d365f7ad9d7df9c9.MAX_BUFFERED_AMOUNT = 8388608);
  var $6366c4ca161bc297$export$d365f7ad9d7df9c9 = _$6366c4ca161bc297$export$d365f7ad9d7df9c9;
  var $a229bedbcaa6ca23$export$ff7c9d4c11d94e8b = class extends (0, $6366c4ca161bc297$export$d365f7ad9d7df9c9) {
    get bufferSize() {
      return this._bufferSize;
    }
    _initializeDataChannel(dc) {
      super._initializeDataChannel(dc);
      this.dataChannel.binaryType = "arraybuffer";
      this.dataChannel.addEventListener("message", (e) => this._handleDataMessage(e));
    }
    _bufferedSend(msg) {
      if (this._buffering || !this._trySend(msg)) {
        this._buffer.push(msg);
        this._bufferSize = this._buffer.length;
      }
    }
    // Returns true if the send succeeds.
    _trySend(msg) {
      if (!this.open) return false;
      if (this.dataChannel.bufferedAmount > (0, $6366c4ca161bc297$export$d365f7ad9d7df9c9).MAX_BUFFERED_AMOUNT) {
        this._buffering = true;
        setTimeout(() => {
          this._buffering = false;
          this._tryBuffer();
        }, 50);
        return false;
      }
      try {
        this.dataChannel.send(msg);
      } catch (e) {
        (0, $257947e92926277a$export$2e2bcd8739ae039).error("DC#:".concat(this.connectionId, " Error when sending:"), e);
        this._buffering = true;
        this.close();
        return false;
      }
      return true;
    }
    // Try to send the first message in the buffer.
    _tryBuffer() {
      if (!this.open) return;
      if (this._buffer.length === 0) return;
      const msg = this._buffer[0];
      if (this._trySend(msg)) {
        this._buffer.shift();
        this._bufferSize = this._buffer.length;
        this._tryBuffer();
      }
    }
    close(options) {
      if (options == null ? void 0 : options.flush) {
        this.send({
          __peerData: {
            type: "close"
          }
        });
        return;
      }
      this._buffer = [];
      this._bufferSize = 0;
      super.close();
    }
    constructor(...args) {
      super(...args);
      this._buffer = [];
      this._bufferSize = 0;
      this._buffering = false;
    }
  };
  var $9fcfddb3ae148f88$export$f0a5a64d5bb37108 = class extends (0, $a229bedbcaa6ca23$export$ff7c9d4c11d94e8b) {
    close(options) {
      super.close(options);
      this._chunkedData = {};
    }
    constructor(peerId, provider, options) {
      super(peerId, provider, options);
      this.chunker = new (0, $fcbcc7538a6776d5$export$f1c5f4c9cb95390b)();
      this.serialization = (0, $78455e22dea96b8c$export$89f507cf986a947).Binary;
      this._chunkedData = {};
    }
    // Handles a DataChannel message.
    _handleDataMessage({ data }) {
      const deserializedData = (0, $0cfd7828ad59115f$export$417857010dc9287f)(data);
      const peerData = deserializedData["__peerData"];
      if (peerData) {
        if (peerData.type === "close") {
          this.close();
          return;
        }
        this._handleChunk(deserializedData);
        return;
      }
      this.emit("data", deserializedData);
    }
    _handleChunk(data) {
      const id = data.__peerData;
      const chunkInfo = this._chunkedData[id] || {
        data: [],
        count: 0,
        total: data.total
      };
      chunkInfo.data[data.n] = new Uint8Array(data.data);
      chunkInfo.count++;
      this._chunkedData[id] = chunkInfo;
      if (chunkInfo.total === chunkInfo.count) {
        delete this._chunkedData[id];
        const data2 = (0, $fcbcc7538a6776d5$export$52c89ebcdc4f53f2)(chunkInfo.data);
        this._handleDataMessage({
          data: data2
        });
      }
    }
    _send(data, chunked) {
      const blob = (0, $0cfd7828ad59115f$export$2a703dbb0cb35339)(data);
      if (blob instanceof Promise) return this._send_blob(blob);
      if (!chunked && blob.byteLength > this.chunker.chunkedMTU) {
        this._sendChunks(blob);
        return;
      }
      this._bufferedSend(blob);
    }
    _send_blob(blobPromise) {
      return __async(this, null, function* () {
        const blob = yield blobPromise;
        if (blob.byteLength > this.chunker.chunkedMTU) {
          this._sendChunks(blob);
          return;
        }
        this._bufferedSend(blob);
      });
    }
    _sendChunks(blob) {
      const blobs = this.chunker.chunk(blob);
      (0, $257947e92926277a$export$2e2bcd8739ae039).log("DC#".concat(this.connectionId, " Try to send ").concat(blobs.length, " chunks..."));
      for (const blob2 of blobs) this.send(blob2, true);
    }
  };
  var $bbaee3f15f714663$export$6f88fe47d32c9c94 = class extends (0, $a229bedbcaa6ca23$export$ff7c9d4c11d94e8b) {
    _handleDataMessage({ data }) {
      super.emit("data", data);
    }
    _send(data, _chunked) {
      this._bufferedSend(data);
    }
    constructor(...args) {
      super(...args);
      this.serialization = (0, $78455e22dea96b8c$export$89f507cf986a947).None;
    }
  };
  var $817f931e3f9096cf$export$48880ac635f47186 = class extends (0, $a229bedbcaa6ca23$export$ff7c9d4c11d94e8b) {
    // Handles a DataChannel message.
    _handleDataMessage({ data }) {
      const deserializedData = this.parse(this.decoder.decode(data));
      const peerData = deserializedData["__peerData"];
      if (peerData && peerData.type === "close") {
        this.close();
        return;
      }
      this.emit("data", deserializedData);
    }
    _send(data, _chunked) {
      const encodedData = this.encoder.encode(this.stringify(data));
      if (encodedData.byteLength >= (0, $4f4134156c446392$export$7debb50ef11d5e0b).chunkedMTU) {
        this.emitError((0, $78455e22dea96b8c$export$49ae800c114df41d).MessageToBig, "Message too big for JSON channel");
        return;
      }
      this._bufferedSend(encodedData);
    }
    constructor(...args) {
      super(...args);
      this.serialization = (0, $78455e22dea96b8c$export$89f507cf986a947).JSON;
      this.encoder = new TextEncoder();
      this.decoder = new TextDecoder();
      this.stringify = JSON.stringify;
      this.parse = JSON.parse;
    }
  };
  var __3;
  var _$416260bce337df90$export$ecd1fc136c422448 = class _$416260bce337df90$export$ecd1fc136c422448 extends (0, $23779d1881157a18$export$6a678e589c8a4542) {
    /**
    * The brokering ID of this peer
    *
    * If no ID was specified in {@apilink Peer | the constructor},
    * this will be `undefined` until the {@apilink PeerEvents | `open`} event is emitted.
    */
    get id() {
      return this._id;
    }
    get options() {
      return this._options;
    }
    get open() {
      return this._open;
    }
    /**
    * @internal
    */
    get socket() {
      return this._socket;
    }
    /**
    * A hash of all connections associated with this peer, keyed by the remote peer's ID.
    * @deprecated
    * Return type will change from Object to Map<string,[]>
    */
    get connections() {
      const plainConnections = /* @__PURE__ */ Object.create(null);
      for (const [k, v] of this._connections) plainConnections[k] = v;
      return plainConnections;
    }
    /**
    * true if this peer and all of its connections can no longer be used.
    */
    get destroyed() {
      return this._destroyed;
    }
    /**
    * false if there is an active connection to the PeerServer.
    */
    get disconnected() {
      return this._disconnected;
    }
    constructor(id, options) {
      super();
      this._serializers = {
        raw: (0, $bbaee3f15f714663$export$6f88fe47d32c9c94),
        json: (0, $817f931e3f9096cf$export$48880ac635f47186),
        binary: (0, $9fcfddb3ae148f88$export$f0a5a64d5bb37108),
        "binary-utf8": (0, $9fcfddb3ae148f88$export$f0a5a64d5bb37108),
        default: (0, $9fcfddb3ae148f88$export$f0a5a64d5bb37108)
      };
      this._id = null;
      this._lastServerId = null;
      this._destroyed = false;
      this._disconnected = false;
      this._open = false;
      this._connections = /* @__PURE__ */ new Map();
      this._lostMessages = /* @__PURE__ */ new Map();
      let userId;
      if (id && id.constructor == Object) options = id;
      else if (id) userId = id.toString();
      options = __spreadValues({
        debug: 0,
        host: (0, $4f4134156c446392$export$7debb50ef11d5e0b).CLOUD_HOST,
        port: (0, $4f4134156c446392$export$7debb50ef11d5e0b).CLOUD_PORT,
        path: "/",
        key: _$416260bce337df90$export$ecd1fc136c422448.DEFAULT_KEY,
        token: (0, $4f4134156c446392$export$7debb50ef11d5e0b).randomToken(),
        config: (0, $4f4134156c446392$export$7debb50ef11d5e0b).defaultConfig,
        referrerPolicy: "strict-origin-when-cross-origin",
        serializers: {}
      }, options);
      this._options = options;
      this._serializers = __spreadValues(__spreadValues({}, this._serializers), this.options.serializers);
      if (this._options.host === "/") this._options.host = window.location.hostname;
      if (this._options.path) {
        if (this._options.path[0] !== "/") this._options.path = "/" + this._options.path;
        if (this._options.path[this._options.path.length - 1] !== "/") this._options.path += "/";
      }
      if (this._options.secure === void 0 && this._options.host !== (0, $4f4134156c446392$export$7debb50ef11d5e0b).CLOUD_HOST) this._options.secure = (0, $4f4134156c446392$export$7debb50ef11d5e0b).isSecure();
      else if (this._options.host == (0, $4f4134156c446392$export$7debb50ef11d5e0b).CLOUD_HOST) this._options.secure = true;
      if (this._options.logFunction) (0, $257947e92926277a$export$2e2bcd8739ae039).setLogFunction(this._options.logFunction);
      (0, $257947e92926277a$export$2e2bcd8739ae039).logLevel = this._options.debug || 0;
      this._api = new (0, $abf266641927cd89$export$2c4e825dc9120f87)(options);
      this._socket = this._createServerConnection();
      if (!(0, $4f4134156c446392$export$7debb50ef11d5e0b).supports.audioVideo && !(0, $4f4134156c446392$export$7debb50ef11d5e0b).supports.data) {
        this._delayedAbort((0, $78455e22dea96b8c$export$9547aaa2e39030ff).BrowserIncompatible, "The current browser does not support WebRTC");
        return;
      }
      if (!!userId && !(0, $4f4134156c446392$export$7debb50ef11d5e0b).validateId(userId)) {
        this._delayedAbort((0, $78455e22dea96b8c$export$9547aaa2e39030ff).InvalidID, 'ID "'.concat(userId, '" is invalid'));
        return;
      }
      if (userId) this._initialize(userId);
      else this._api.retrieveId().then((id2) => this._initialize(id2)).catch((error) => this._abort((0, $78455e22dea96b8c$export$9547aaa2e39030ff).ServerError, error));
    }
    _createServerConnection() {
      const socket = new (0, $8f5bfa60836d261d$export$4798917dbf149b79)(this._options.secure, this._options.host, this._options.port, this._options.path, this._options.key, this._options.pingInterval);
      socket.on((0, $78455e22dea96b8c$export$3b5c4a4b6354f023).Message, (data) => {
        this._handleMessage(data);
      });
      socket.on((0, $78455e22dea96b8c$export$3b5c4a4b6354f023).Error, (error) => {
        this._abort((0, $78455e22dea96b8c$export$9547aaa2e39030ff).SocketError, error);
      });
      socket.on((0, $78455e22dea96b8c$export$3b5c4a4b6354f023).Disconnected, () => {
        if (this.disconnected) return;
        this.emitError((0, $78455e22dea96b8c$export$9547aaa2e39030ff).Network, "Lost connection to server.");
        this.disconnect();
      });
      socket.on((0, $78455e22dea96b8c$export$3b5c4a4b6354f023).Close, () => {
        if (this.disconnected) return;
        this._abort((0, $78455e22dea96b8c$export$9547aaa2e39030ff).SocketClosed, "Underlying socket is already closed.");
      });
      return socket;
    }
    /** Initialize a connection with the server. */
    _initialize(id) {
      this._id = id;
      this.socket.start(id, this._options.token);
    }
    /** Handles messages from the server. */
    _handleMessage(message) {
      const type = message.type;
      const payload = message.payload;
      const peerId = message.src;
      switch (type) {
        case (0, $78455e22dea96b8c$export$adb4a1754da6f10d).Open:
          this._lastServerId = this.id;
          this._open = true;
          this.emit("open", this.id);
          break;
        case (0, $78455e22dea96b8c$export$adb4a1754da6f10d).Error:
          this._abort((0, $78455e22dea96b8c$export$9547aaa2e39030ff).ServerError, payload.msg);
          break;
        case (0, $78455e22dea96b8c$export$adb4a1754da6f10d).IdTaken:
          this._abort((0, $78455e22dea96b8c$export$9547aaa2e39030ff).UnavailableID, 'ID "'.concat(this.id, '" is taken'));
          break;
        case (0, $78455e22dea96b8c$export$adb4a1754da6f10d).InvalidKey:
          this._abort((0, $78455e22dea96b8c$export$9547aaa2e39030ff).InvalidKey, 'API KEY "'.concat(this._options.key, '" is invalid'));
          break;
        case (0, $78455e22dea96b8c$export$adb4a1754da6f10d).Leave:
          (0, $257947e92926277a$export$2e2bcd8739ae039).log("Received leave message from ".concat(peerId));
          this._cleanupPeer(peerId);
          this._connections.delete(peerId);
          break;
        case (0, $78455e22dea96b8c$export$adb4a1754da6f10d).Expire:
          this.emitError((0, $78455e22dea96b8c$export$9547aaa2e39030ff).PeerUnavailable, "Could not connect to peer ".concat(peerId));
          break;
        case (0, $78455e22dea96b8c$export$adb4a1754da6f10d).Offer: {
          const connectionId = payload.connectionId;
          let connection = this.getConnection(peerId, connectionId);
          if (connection) {
            connection.close();
            (0, $257947e92926277a$export$2e2bcd8739ae039).warn("Offer received for existing Connection ID:".concat(connectionId));
          }
          if (payload.type === (0, $78455e22dea96b8c$export$3157d57b4135e3bc).Media) {
            const mediaConnection = new (0, $5c1d08c7c57da9a3$export$4a84e95a2324ac29)(peerId, this, {
              connectionId,
              _payload: payload,
              metadata: payload.metadata
            });
            connection = mediaConnection;
            this._addConnection(peerId, connection);
            this.emit("call", mediaConnection);
          } else if (payload.type === (0, $78455e22dea96b8c$export$3157d57b4135e3bc).Data) {
            const dataConnection = new this._serializers[payload.serialization](peerId, this, {
              connectionId,
              _payload: payload,
              metadata: payload.metadata,
              label: payload.label,
              serialization: payload.serialization,
              reliable: payload.reliable
            });
            connection = dataConnection;
            this._addConnection(peerId, connection);
            this.emit("connection", dataConnection);
          } else {
            (0, $257947e92926277a$export$2e2bcd8739ae039).warn("Received malformed connection type:".concat(payload.type));
            return;
          }
          const messages = this._getMessages(connectionId);
          for (const message2 of messages) connection.handleMessage(message2);
          break;
        }
        default: {
          if (!payload) {
            (0, $257947e92926277a$export$2e2bcd8739ae039).warn("You received a malformed message from ".concat(peerId, " of type ").concat(type));
            return;
          }
          const connectionId = payload.connectionId;
          const connection = this.getConnection(peerId, connectionId);
          if (connection && connection.peerConnection)
            connection.handleMessage(message);
          else if (connectionId)
            this._storeMessage(connectionId, message);
          else (0, $257947e92926277a$export$2e2bcd8739ae039).warn("You received an unrecognized message:", message);
          break;
        }
      }
    }
    /** Stores messages without a set up connection, to be claimed later. */
    _storeMessage(connectionId, message) {
      if (!this._lostMessages.has(connectionId)) this._lostMessages.set(connectionId, []);
      this._lostMessages.get(connectionId).push(message);
    }
    /**
    * Retrieve messages from lost message store
    * @internal
    */
    //TODO Change it to private
    _getMessages(connectionId) {
      const messages = this._lostMessages.get(connectionId);
      if (messages) {
        this._lostMessages.delete(connectionId);
        return messages;
      }
      return [];
    }
    /**
    * Connects to the remote peer specified by id and returns a data connection.
    * @param peer The brokering ID of the remote peer (their {@apilink Peer.id}).
    * @param options for specifying details about Peer Connection
    */
    connect(peer, options = {}) {
      options = __spreadValues({
        serialization: "default"
      }, options);
      if (this.disconnected) {
        (0, $257947e92926277a$export$2e2bcd8739ae039).warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available.");
        this.emitError((0, $78455e22dea96b8c$export$9547aaa2e39030ff).Disconnected, "Cannot connect to new Peer after disconnecting from server.");
        return;
      }
      const dataConnection = new this._serializers[options.serialization](peer, this, options);
      this._addConnection(peer, dataConnection);
      return dataConnection;
    }
    /**
    * Calls the remote peer specified by id and returns a media connection.
    * @param peer The brokering ID of the remote peer (their peer.id).
    * @param stream The caller's media stream
    * @param options Metadata associated with the connection, passed in by whoever initiated the connection.
    */
    call(peer, stream, options = {}) {
      if (this.disconnected) {
        (0, $257947e92926277a$export$2e2bcd8739ae039).warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect.");
        this.emitError((0, $78455e22dea96b8c$export$9547aaa2e39030ff).Disconnected, "Cannot connect to new Peer after disconnecting from server.");
        return;
      }
      if (!stream) {
        (0, $257947e92926277a$export$2e2bcd8739ae039).error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");
        return;
      }
      const mediaConnection = new (0, $5c1d08c7c57da9a3$export$4a84e95a2324ac29)(peer, this, __spreadProps(__spreadValues({}, options), {
        _stream: stream
      }));
      this._addConnection(peer, mediaConnection);
      return mediaConnection;
    }
    /** Add a data/media connection to this peer. */
    _addConnection(peerId, connection) {
      (0, $257947e92926277a$export$2e2bcd8739ae039).log("add connection ".concat(connection.type, ":").concat(connection.connectionId, " to peerId:").concat(peerId));
      if (!this._connections.has(peerId)) this._connections.set(peerId, []);
      this._connections.get(peerId).push(connection);
    }
    //TODO should be private
    _removeConnection(connection) {
      const connections = this._connections.get(connection.peer);
      if (connections) {
        const index = connections.indexOf(connection);
        if (index !== -1) connections.splice(index, 1);
      }
      this._lostMessages.delete(connection.connectionId);
    }
    /** Retrieve a data/media connection for this peer. */
    getConnection(peerId, connectionId) {
      const connections = this._connections.get(peerId);
      if (!connections) return null;
      for (const connection of connections) {
        if (connection.connectionId === connectionId) return connection;
      }
      return null;
    }
    _delayedAbort(type, message) {
      setTimeout(() => {
        this._abort(type, message);
      }, 0);
    }
    /**
    * Emits an error message and destroys the Peer.
    * The Peer is not destroyed if it's in a disconnected state, in which case
    * it retains its disconnected state and its existing connections.
    */
    _abort(type, message) {
      (0, $257947e92926277a$export$2e2bcd8739ae039).error("Aborting!");
      this.emitError(type, message);
      if (!this._lastServerId) this.destroy();
      else this.disconnect();
    }
    /**
    * Destroys the Peer: closes all active connections as well as the connection
    * to the server.
    *
    * :::caution
    * This cannot be undone; the respective peer object will no longer be able
    * to create or receive any connections, its ID will be forfeited on the server,
    * and all of its data and media connections will be closed.
    * :::
    */
    destroy() {
      if (this.destroyed) return;
      (0, $257947e92926277a$export$2e2bcd8739ae039).log("Destroy peer with ID:".concat(this.id));
      this.disconnect();
      this._cleanup();
      this._destroyed = true;
      this.emit("close");
    }
    /** Disconnects every connection on this peer. */
    _cleanup() {
      for (const peerId of this._connections.keys()) {
        this._cleanupPeer(peerId);
        this._connections.delete(peerId);
      }
      this.socket.removeAllListeners();
    }
    /** Closes all connections to this peer. */
    _cleanupPeer(peerId) {
      const connections = this._connections.get(peerId);
      if (!connections) return;
      for (const connection of connections) connection.close();
    }
    /**
    * Disconnects the Peer's connection to the PeerServer. Does not close any
    *  active connections.
    * Warning: The peer can no longer create or accept connections after being
    *  disconnected. It also cannot reconnect to the server.
    */
    disconnect() {
      if (this.disconnected) return;
      const currentId = this.id;
      (0, $257947e92926277a$export$2e2bcd8739ae039).log("Disconnect peer with ID:".concat(currentId));
      this._disconnected = true;
      this._open = false;
      this.socket.close();
      this._lastServerId = currentId;
      this._id = null;
      this.emit("disconnected", currentId);
    }
    /** Attempts to reconnect with the same ID.
    *
    * Only {@apilink Peer.disconnect | disconnected peers} can be reconnected.
    * Destroyed peers cannot be reconnected.
    * If the connection fails (as an example, if the peer's old ID is now taken),
    * the peer's existing connections will not close, but any associated errors events will fire.
    */
    reconnect() {
      if (this.disconnected && !this.destroyed) {
        (0, $257947e92926277a$export$2e2bcd8739ae039).log("Attempting reconnection to server with ID ".concat(this._lastServerId));
        this._disconnected = false;
        this._initialize(this._lastServerId);
      } else if (this.destroyed) throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");
      else if (!this.disconnected && !this.open)
        (0, $257947e92926277a$export$2e2bcd8739ae039).error("In a hurry? We're still trying to make the initial connection!");
      else throw new Error("Peer ".concat(this.id, " cannot reconnect because it is not disconnected from the server!"));
    }
    /**
    * Get a list of available peer IDs. If you're running your own server, you'll
    * want to set allow_discovery: true in the PeerServer options. If you're using
    * the cloud server, email team@peerjs.com to get the functionality enabled for
    * your key.
    */
    listAllPeers(cb = (_) => {
    }) {
      this._api.listAllPeers().then((peers) => cb(peers)).catch((error) => this._abort((0, $78455e22dea96b8c$export$9547aaa2e39030ff).ServerError, error));
    }
  };
  __3 = new WeakMap();
  __privateAdd(_$416260bce337df90$export$ecd1fc136c422448, __3, _$416260bce337df90$export$ecd1fc136c422448.DEFAULT_KEY = "peerjs");
  var $416260bce337df90$export$ecd1fc136c422448 = _$416260bce337df90$export$ecd1fc136c422448;

  // src/shared/link.js
  var RT = "wss://hgbxafqhohafgjmpncsy.supabase.co/realtime/v1/websocket?apikey=sb_publishable_0S2ZnMqGTIbuk3pKKnDCtg_ADTeDwVP&vsn=1.0.0";
  var ICE = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun.cloudflare.com:3478" }] };
  var W2 = typeof window !== "undefined" ? window : {};
  var RTC = W2.RTCPeerConnection || W2.webkitRTCPeerConnection;
  var noop = () => {
  };
  var sdpOf = (d) => W2.RTCSessionDescription ? new W2.RTCSessionDescription(d) : d;
  var iceOf = (c) => W2.RTCIceCandidate ? new W2.RTCIceCandidate(c) : c;
  var cand = (c) => ({ candidate: c.candidate, sdpMid: c.sdpMid, sdpMLineIndex: c.sdpMLineIndex });
  function Channel(room, me, on2) {
    const topic = "realtime:hb2-" + room;
    let ws = null, ref = 1, joined = false, hb = null, dead = false, backoff = 600;
    const raw = (o) => {
      try {
        ws.send(JSON.stringify(o));
        return true;
      } catch (e) {
        return false;
      }
    };
    function open() {
      if (dead || W2.HB_NORT) return;
      try {
        ws = new WebSocket(RT);
      } catch (e) {
        again();
        return;
      }
      const sock = ws;
      sock.onopen = () => {
        raw({ topic, event: "phx_join", payload: { config: { broadcast: { ack: false, self: false }, presence: { key: "" }, postgres_changes: [], private: false } }, ref: String(ref++), join_ref: "1" });
        clearInterval(hb);
        hb = setInterval(() => raw({ topic: "phoenix", event: "heartbeat", payload: {}, ref: String(ref++) }), 25e3);
      };
      sock.onmessage = (ev) => {
        let m;
        try {
          m = JSON.parse(ev.data);
        } catch (e) {
          return;
        }
        if (m.topic !== topic) return;
        if (m.event === "phx_reply" && !joined) {
          if (m.payload && m.payload.status === "ok") {
            joined = true;
            backoff = 600;
            on2.up(true);
          } else {
            log("rt_refused", { r: JSON.stringify(m.payload || "").slice(0, 120) }, "rtr");
            try {
              sock.close();
            } catch (e) {
            }
          }
        } else if (m.event === "broadcast" && m.payload && m.payload.event === "m") {
          const d = m.payload.payload;
          if (d && d.to === me) on2.msg(d);
        } else if (m.event === "phx_error" || m.event === "phx_close") {
          try {
            sock.close();
          } catch (e) {
          }
        }
      };
      sock.onerror = noop;
      sock.onclose = () => {
        if (ws !== sock) return;
        clearInterval(hb);
        if (joined) {
          joined = false;
          on2.up(false);
        }
        again();
      };
    }
    function again() {
      if (dead) return;
      setTimeout(open, backoff);
      backoff = Math.min(backoff * 1.7, 6e3);
    }
    this.send = (to, d) => {
      if (!joined) return false;
      d.to = to;
      d.from = me;
      return raw({ topic, event: "broadcast", payload: { type: "broadcast", event: "m", payload: d }, ref: String(ref++), join_ref: "1" });
    };
    this.close = () => {
      dead = true;
      clearInterval(hb);
      try {
        ws.close();
      } catch (e) {
      }
    };
    this.joined = () => joined;
    open();
  }
  function makeLink(peer) {
    const h = {}, L = {
      peer,
      open: false,
      fast: false,
      dead: false,
      dc: null,
      pc: null,
      rd: false,
      q: null,
      on(ev, fn) {
        (h[ev] || (h[ev] = [])).push(fn);
        return L;
      },
      emit(ev, a) {
        (h[ev] || []).slice().forEach((fn) => fn(a));
      }
    };
    return L;
  }
  function sender(L, relay) {
    let last2 = 0, pend = null, timer = null;
    L.send = (m) => {
      const dc = L.dc;
      if (dc && dc.readyState === "open") {
        try {
          dc.send(JSON.stringify(m));
          return;
        } catch (e) {
        }
      }
      const t = m && m.t;
      if (!(L.via && L.via.direct) && (t === "a" || t === "p" || t === "k")) {
        const now2 = Date.now();
        if (now2 - last2 < 70) {
          pend = m;
          if (!timer) timer = setTimeout(() => {
            timer = null;
            if (pend && !L.dead) {
              const x = pend;
              pend = null;
              last2 = Date.now();
              relay(x);
            }
          }, 70);
          return;
        }
        last2 = now2;
        pend = null;
      }
      relay(m);
    };
  }
  function wire(L, dc) {
    dc.onopen = () => {
      if (L.dead) return;
      L.dc = dc;
      L.fast = true;
      log("link_fast", null, "lf");
    };
    dc.onmessage = (e) => {
      let m;
      try {
        m = JSON.parse(e.data);
      } catch (x) {
        return;
      }
      if (L.open) L.emit("data", m);
    };
    dc.onclose = () => {
      if (L.dc === dc) {
        L.dc = null;
        L.fast = false;
      }
    };
  }
  function closeRtc(L) {
    try {
      if (L.dc) L.dc.close();
    } catch (e) {
    }
    try {
      if (L.pc) L.pc.close();
    } catch (e) {
    }
    L.dc = null;
    L.pc = null;
    L.fast = false;
    L.rd = false;
    L.q = null;
  }
  function addIce(L, c) {
    if (!L.pc) return;
    if (L.rd) L.pc.addIceCandidate(iceOf(c)).catch(noop);
    else (L.q || (L.q = [])).push(c);
  }
  function remoteSet(L) {
    L.rd = true;
    (L.q || []).forEach((c) => L.pc.addIceCandidate(iceOf(c)).catch(noop));
    L.q = null;
  }
  function peerHost(room, onUp, handle) {
    let peer = null, dead = false;
    const conns = {};
    const via = { direct: true, send(to, d) {
      const c = conns[to];
      if (!c || !c.open) return false;
      d.to = to;
      d.from = "tv";
      try {
        c.send(d);
        return true;
      } catch (e) {
        return false;
      }
    } };
    function open() {
      if (dead || W2.HB_NOPJ) return;
      let p;
      try {
        p = peer = new $416260bce337df90$export$ecd1fc136c422448("hb2-" + room, { debug: 0 });
      } catch (e) {
        return;
      }
      p.on("open", () => onUp(true));
      p.on("connection", (c) => {
        let id = null;
        c.on("data", (d) => {
          if (typeof d === "string") {
            try {
              d = JSON.parse(d);
            } catch (e) {
              return;
            }
          }
          if (!d || !d.from || d.to !== "tv") return;
          id = String(d.from);
          conns[id] = c;
          handle(d, via);
        });
        c.on("close", () => {
          if (id && conns[id] === c) {
            delete conns[id];
            handle({ from: id, t: "gone" }, via);
          }
        });
        c.on("error", noop);
      });
      p.on("disconnected", () => onUp(false));
      p.on("error", (e) => {
        if (e.type === "unavailable-id") {
          try {
            p.destroy();
          } catch (_) {
          }
        }
      });
    }
    open();
    const t = setInterval(() => {
      if (dead || !peer) return;
      if (peer.destroyed) open();
      else if (peer.disconnected) {
        try {
          peer.reconnect();
        } catch (e) {
        }
      }
    }, 7e3);
    return { via, close() {
      dead = true;
      clearInterval(t);
      try {
        peer.destroy();
      } catch (e) {
      }
    } };
  }
  function hostRoom(room, on2) {
    const links = {}, live2 = { rt: false, pj: false };
    const report = () => on2.up(live2.rt || live2.pj);
    const kill = (L) => {
      L.dead = true;
      L.open = false;
      closeRtc(L);
      if (links[L.peer] === L) delete links[L.peer];
    };
    function handle(d, via) {
      const id = String(d.from || "");
      if (!id || id === "tv") return;
      let L = links[id];
      if (d.t === "k") {
        if (L && L.nonce === d.n) {
          L.via = via;
          via.send(id, { t: "ok" });
          return;
        }
        if (L) {
          kill(L);
          L.emit("close");
        }
        L = links[id] = makeLink(id);
        L.nonce = d.n;
        L.open = true;
        L.via = via;
        sender(L, (m) => L.via.send(id, { t: "m", d: m }));
        L.close = () => {
          if (L.dead) return;
          L.via.send(id, { t: "bye", n: L.nonce });
          kill(L);
          L.emit("close");
        };
        via.send(id, { t: "ok" });
        on2.link(L);
        if (via.direct) {
          L.fast = true;
          log("link_pj", null, "lpj");
        } else offer(L);
        return;
      }
      if (!L) {
        if (d.t === "m") via.send(id, { t: "bye" });
        return;
      }
      if (d.t === "gone") {
        if (L.via === via) {
          kill(L);
          L.emit("close");
        }
        return;
      }
      if (d.t === "bye") {
        if (!d.n || d.n === L.nonce) {
          kill(L);
          L.emit("close");
        }
        return;
      }
      L.via = via;
      if (d.t === "m") L.emit("data", d.d);
      else if (d.t === "ans" && L.pc) L.pc.setRemoteDescription(sdpOf(d.sdp)).then(() => remoteSet(L)).catch(noop);
      else if (d.t === "ice") addIce(L, d.c);
    }
    const ch = new Channel(room, "tv", { up(ok) {
      live2.rt = ok;
      report();
    }, msg(d) {
      handle(d, ch);
    } });
    const pj = peerHost(room, (ok) => {
      live2.pj = ok;
      report();
    }, handle);
    function offer(L) {
      if (!RTC) return;
      let pc, dc;
      try {
        pc = new RTC(ICE);
        dc = pc.createDataChannel("hb", { ordered: true });
      } catch (e) {
        return;
      }
      L.pc = pc;
      wire(L, dc);
      pc.onicecandidate = (e) => {
        if (e.candidate && !L.dead) ch.send(L.peer, { t: "ice", c: cand(e.candidate) });
      };
      pc.createOffer().then((o) => pc.setLocalDescription(o).then(() => {
        ch.send(L.peer, { t: "off", sdp: { type: o.type, sdp: o.sdp } });
      })).catch(noop);
    }
    return { close() {
      Object.keys(links).forEach((k) => kill(links[k]));
      ch.close();
      pj.close();
    } };
  }

  // src/screen/net.js
  var LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  var code4 = () => {
    let s = "";
    for (let i = 0; i < 4; i++) s += LETTERS[Math.floor(Math.random() * LETTERS.length)];
    return s;
  };
  var ls = { get(k) {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  }, set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (e) {
    }
  } };
  var net = { room: null, status: "starting", peer: null, tries: 0, lastErr: "" };
  var P = { list: [], hostId: null, lock: false, free: false, banned: {}, on: {} };
  var MAX_PLAYERS = 8;
  var now = () => performance.now();
  var emit2 = (ev, a, b) => {
    if (P.on[ev]) P.on[ev](a, b);
  };
  function startNet() {
    let room = ls.get("hb_room");
    if (!room || !/^[A-Z]{4}$/.test(room)) room = code4();
    net.room = room;
    restorePlayers();
    openPeer();
  }
  function openPeer() {
    if (net.host) {
      try {
        net.host.close();
      } catch (e) {
      }
    }
    net.status = "connecting";
    net.host = hostRoom(net.room, {
      up(ok) {
        if (ok) {
          net.status = "ready";
          ls.set("hb_room", net.room);
          window.HB_ROOM = net.room;
          log("peer_open", null, "po");
        } else if (net.status === "ready") net.status = "reconnecting";
      },
      link(L) {
        attach(L);
      }
    });
  }
  var byId = (id) => P.list.filter((p) => p.id === id)[0] || null;
  var phones = () => P.list.filter((p) => p.connected && !p.local);
  var host = () => byId(P.hostId);
  var newInput = () => ({ x: 0, y: 0, b: {}, px: 0.5, py: 0.5 });
  function freeSeat() {
    for (let s = 1; s <= MAX_PLAYERS; s++) if (!P.list.some((p) => p.seat === s)) return s;
    return 0;
  }
  function freeColor(want, me) {
    const used = P.list.filter((p) => p !== me).map((p) => p.color);
    if (used.indexOf(want) < 0) return want;
    for (let c = 0; c < 8; c++) if (used.indexOf(c) < 0) return c;
    return want;
  }
  var cleanName = (n) => String(n || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 12);
  function save() {
    ls.set("hb2_players", JSON.stringify({ t: Date.now(), hostId: P.hostId, list: P.list.filter((p) => !p.local).map((p) => ({ id: p.id, seat: p.seat, name: p.name, color: p.color, face: p.face, pts: p.pts, wins: p.wins })) }));
  }
  function restorePlayers() {
    try {
      const d = JSON.parse(ls.get("hb2_players") || "null");
      if (!d || Date.now() - d.t > 20 * 6e4) return;
      d.list.forEach((s) => {
        if (s.seat >= 1 && s.seat <= MAX_PLAYERS) P.list.push(Object.assign({ connected: false, conn: null, in: newInput(), dropAt: now(), lastSeen: 0, restored: true }, s));
      });
      P.hostId = d.hostId;
    } catch (e) {
    }
  }
  function attach(conn) {
    let p = null, hello = false;
    const timer = setTimeout(() => {
      if (!hello) {
        try {
          conn.close();
        } catch (e) {
        }
      }
    }, 6e3);
    conn.on("data", (m) => {
      if (typeof m === "string") {
        try {
          m = JSON.parse(m);
        } catch (e) {
          return;
        }
      }
      if (!m || typeof m !== "object") return;
      if (!hello) {
        if (m.t !== "hi" || !m.id) return;
        hello = true;
        clearTimeout(timer);
        p = join(conn, m);
        return;
      }
      if (!p || p.conn !== conn) return;
      p.lastSeen = now();
      if (m.t === "hb") {
        if (m.rtt != null) p.rtt = m.rtt;
        send(p, { t: "hb", ts: m.ts });
        return;
      }
      emit2("msg", p, m);
    });
    conn.on("close", () => {
      if (p && p.conn === conn) drop(p, "close");
    });
    conn.on("error", () => {
      if (p && p.conn === conn) drop(p, "error");
    });
  }
  function refuse(conn, why) {
    try {
      conn.send({ t: "no", why });
    } catch (e) {
    }
    setTimeout(() => {
      try {
        conn.close();
      } catch (e) {
      }
    }, 400);
    return null;
  }
  function join(conn, m) {
    const id = String(m.id).slice(0, 40);
    if (P.banned[id]) return refuse(conn, "kick");
    let p = byId(id), isNew = false;
    if (!p) {
      if (P.lock) return refuse(conn, "lock");
      const seat = freeSeat();
      if (!seat) return refuse(conn, "full");
      p = { id, seat, name: "", color: seat - 1, face: 0, connected: false, pts: 0, wins: 0, in: newInput(), conn: null };
      P.list.push(p);
      P.list.sort((a, b) => a.seat - b.seat);
      isNew = true;
    } else if (p.conn && p.conn !== conn) {
      const old = p.conn;
      p.conn = null;
      refuse(old, "moved");
    }
    const back = !isNew && !p.connected;
    p.conn = conn;
    p.connected = true;
    p.away = false;
    p.restored = false;
    p.lastSeen = now();
    setProfile(p, m, true);
    p.cap = m.cap || {};
    p.ver = m.v;
    if (!host() || !host().connected && now() - (host().dropAt || 0) > 4e3) setHost(p.id, "first");
    send(p, { t: "wel", seat: p.seat, room: net.room, color: p.color, name: p.name, host: P.hostId === p.id, v: "3.7.0" });
    save();
    log("join", { seat: p.seat, isNew, n: phones().length, cap: p.cap, v: p.ver });
    emit2("join", p, { isNew, back });
    return p;
  }
  function setProfile(p, m, quiet) {
    p.name = cleanName(m.n) || "Player " + p.seat;
    p.face = clamp(m.f | 0, 0, 7);
    p.color = freeColor(clamp(m.c | 0, 0, 7), p);
    if (!quiet) {
      send(p, { t: "wel", seat: p.seat, room: net.room, color: p.color, name: p.name, host: P.hostId === p.id, v: "3.7.0" });
      save();
      emit2("change", "profile");
    }
  }
  function drop(p, why) {
    p.connected = false;
    p.conn = null;
    p.dropAt = now();
    p.in = newInput();
    log("drop", { seat: p.seat, why });
    emit2("leave", p, why);
  }
  function send(p, m) {
    if (p && p.conn && p.conn.open) {
      try {
        p.conn.send(m);
        return true;
      } catch (e) {
      }
    }
    return false;
  }
  function setHost(id, why) {
    if (P.hostId === id) return;
    P.hostId = id;
    P.list.forEach((p) => {
      p.host = p.id === id;
    });
    save();
    emit2("change", "host", why);
  }
  function removePlayer(p, why) {
    const c = p.conn;
    p.conn = null;
    p.connected = false;
    P.list = P.list.filter((x) => x !== p);
    if (P.hostId === p.id) P.hostId = null;
    if (c) setTimeout(() => {
      try {
        c.close();
      } catch (e) {
      }
    }, 400);
    save();
    emit2("change", "remove", why);
  }
  function kick(id) {
    const p = byId(id);
    if (!p || p.local) return;
    P.banned[id] = 1;
    send(p, { t: "no", why: "kick" });
    removePlayer(p, "kick");
  }
  function addLocal() {
    let p = byId("local");
    if (p) return p;
    const seat = freeSeat() || 1;
    p = { id: "local", local: true, seat, name: IS_PC ? "Keyboard" : "TV Remote", color: freeColor(seat - 1, null), face: 3, connected: true, pts: 0, wins: 0, in: newInput(), conn: null, lastSeen: now() };
    P.list.push(p);
    P.list.sort((a, b) => a.seat - b.seat);
    emit2("change", "local");
    return p;
  }
  function removeLocal() {
    const p = byId("local");
    if (p) {
      P.list = P.list.filter((x) => x !== p);
      emit2("change", "local");
    }
  }
  function tickPlayers(inGame2) {
    const t = now();
    P.list.forEach((p) => {
      if (p.connected && !p.local && t - p.lastSeen > 6500) {
        const c = p.conn;
        drop(p, "timeout");
        try {
          c && c.close();
        } catch (e) {
        }
      }
    });
    const h = host();
    if (!h || !h.connected && t - (h.dropAt || 0) > 8e3) {
      const next = phones()[0];
      if (next && next.id !== P.hostId) setHost(next.id, "auto");
    }
    if (!inGame2) {
      P.list.slice().forEach((p) => {
        if (!p.connected && !p.local && t - (p.dropAt || 0) > (p.restored ? 45e3 : 24e4)) removePlayer(p, "gone");
      });
    }
  }
  var savePlayers = save;

  // src/screen/ui/avatars.js
  function drawBean(g2, x, y, s, color, face, o) {
    o = o || {};
    const sq = o.squash || 0, w = s * 0.76 * (1 + sq * 0.5), h = s * (1 - sq * 0.5), r = w / 2;
    const top = -h, bot = -s * 0.05, dark2 = shade(color, -0.45);
    g2.save();
    g2.translate(x, y);
    if (o.alpha != null) g2.globalAlpha = o.alpha;
    if (o.shadow !== false) {
      g2.fillStyle = "rgba(0,0,0,0.22)";
      g2.beginPath();
      g2.ellipse(0, 0, r * 1.05, s * 0.07, 0, 0, TAU);
      g2.fill();
    }
    if (o.rot) g2.rotate(o.rot);
    if (o.flip) g2.scale(-1, 1);
    const fo = o.step != null ? Math.sin(o.step) * s * 0.07 : 0;
    g2.fillStyle = dark2;
    g2.beginPath();
    g2.ellipse(-r * 0.5, -s * 0.03 - Math.max(0, fo), s * 0.12, s * 0.065, 0, 0, TAU);
    g2.fill();
    g2.beginPath();
    g2.ellipse(r * 0.5, -s * 0.03 - Math.max(0, -fo), s * 0.12, s * 0.065, 0, 0, TAU);
    g2.fill();
    if (o.arms) {
      g2.strokeStyle = shade(color, -0.2);
      g2.lineWidth = s * 0.11;
      g2.lineCap = "round";
      for (let i = 0; i < 2; i++) {
        const a = o.arms[i];
        if (a == null) continue;
        const sx = (i ? 1 : -1) * r * 0.82, sy = top + h * 0.55, len = s * 0.3;
        g2.beginPath();
        g2.moveTo(sx, sy);
        g2.lineTo(sx + Math.cos(a) * len, sy + Math.sin(a) * len);
        g2.stroke();
      }
    }
    g2.fillStyle = color;
    g2.beginPath();
    g2.moveTo(-r, bot - r * 0.9);
    g2.bezierCurveTo(-r, top + r * 0.2, -r * 0.75, top, 0, top);
    g2.bezierCurveTo(r * 0.75, top, r, top + r * 0.2, r, bot - r * 0.9);
    g2.bezierCurveTo(r, bot - r * 0.1, r * 0.6, bot, 0, bot);
    g2.bezierCurveTo(-r * 0.6, bot, -r, bot - r * 0.1, -r, bot - r * 0.9);
    g2.fill();
    g2.fillStyle = shade(color, -0.16);
    g2.beginPath();
    g2.moveTo(-r * 0.99, bot - r * 0.75);
    g2.bezierCurveTo(-r * 0.55, bot - r * 0.25, r * 0.55, bot - r * 0.25, r * 0.99, bot - r * 0.75);
    g2.bezierCurveTo(r, bot - r * 0.1, r * 0.6, bot, 0, bot);
    g2.bezierCurveTo(-r * 0.6, bot, -r, bot - r * 0.1, -r * 0.99, bot - r * 0.75);
    g2.fill();
    g2.fillStyle = "rgba(255,255,255,0.3)";
    g2.beginPath();
    g2.ellipse(-r * 0.45, top + h * 0.2, r * 0.17, h * 0.09, -0.5, 0, TAU);
    g2.fill();
    if (!o.back) drawFace(g2, r, top, h, s, color, face | 0, o);
    if (o.crown) {
      const cs = s * 0.16, cy = top + s * 0.02;
      g2.fillStyle = "#FFD23F";
      g2.beginPath();
      g2.moveTo(-cs, cy);
      g2.lineTo(-cs, cy - cs * 0.9);
      g2.lineTo(-cs * 0.45, cy - cs * 0.4);
      g2.lineTo(0, cy - cs * 1.15);
      g2.lineTo(cs * 0.45, cy - cs * 0.4);
      g2.lineTo(cs, cy - cs * 0.9);
      g2.lineTo(cs, cy);
      g2.closePath();
      g2.fill();
    }
    g2.restore();
  }
  function drawFace(g2, r, top, h, s, color, face, o) {
    const mood = o.mood, look = o.look || 0, lookY = o.lookY || 0;
    const ey = top + h * 0.37, ex = r * 0.4, er = s * 0.09, ink = "#1b1838";
    const blink = o.blink || 0;
    const eye = (cx, open, style) => {
      if (style === "arc") {
        g2.strokeStyle = ink;
        g2.lineWidth = s * 0.035;
        g2.lineCap = "round";
        g2.beginPath();
        g2.arc(cx, ey + er * 0.25, er * 0.8, Math.PI * 1.15, Math.PI * 1.85);
        g2.stroke();
        return;
      }
      if (style === "x") {
        g2.strokeStyle = ink;
        g2.lineWidth = s * 0.035;
        g2.lineCap = "round";
        g2.beginPath();
        g2.moveTo(cx - er * 0.6, ey - er * 0.6);
        g2.lineTo(cx + er * 0.6, ey + er * 0.6);
        g2.moveTo(cx + er * 0.6, ey - er * 0.6);
        g2.lineTo(cx - er * 0.6, ey + er * 0.6);
        g2.stroke();
        return;
      }
      const oy2 = Math.max(0.12, open);
      g2.fillStyle = "#fff";
      g2.beginPath();
      g2.ellipse(cx, ey, er, er * oy2, 0, 0, TAU);
      g2.fill();
      g2.fillStyle = ink;
      g2.beginPath();
      g2.ellipse(cx + look * er * 0.4, ey + lookY * er * 0.35, er * 0.5, er * 0.5 * Math.min(1, oy2 * 1.2), 0, 0, TAU);
      g2.fill();
      g2.fillStyle = "#fff";
      g2.beginPath();
      g2.arc(cx + look * er * 0.4 - er * 0.15, ey + lookY * er * 0.35 - er * 0.18, er * 0.14, 0, TAU);
      g2.fill();
    };
    let lo = 1 - blink, ro = 1 - blink, ls2 = "", rs = "", mouth = face;
    if (mood === "happy") {
      ls2 = rs = "arc";
      mouth = 6;
    } else if (mood === "sad") {
      mouth = 8;
      lo *= 0.8;
      ro *= 0.8;
    } else if (mood === "shock") {
      mouth = 2;
      lo = ro = 1.15;
    } else if (mood === "ko") {
      ls2 = rs = "x";
      mouth = 2;
    } else if (mood === "angry") {
      mouth = 5;
    } else {
      if (face === 3) {
        lo *= 0.6;
        ro *= 0.6;
      }
      if (face === 4) {
        rs = "arc";
      }
      if (face === 6) {
        ls2 = rs = "arc";
      }
    }
    eye(-ex, lo, ls2);
    eye(ex, ro, rs);
    if (face === 5 || mood === "angry") {
      g2.strokeStyle = ink;
      g2.lineWidth = s * 0.04;
      g2.lineCap = "round";
      g2.beginPath();
      g2.moveTo(-ex - er, ey - er * 1.35);
      g2.lineTo(-ex + er * 0.7, ey - er * 0.95);
      g2.moveTo(ex + er, ey - er * 1.35);
      g2.lineTo(ex - er * 0.7, ey - er * 0.95);
      g2.stroke();
    }
    const my = top + h * 0.57, mw = r * 0.34;
    g2.strokeStyle = ink;
    g2.fillStyle = ink;
    g2.lineWidth = s * 0.035;
    g2.lineCap = "round";
    switch (mouth) {
      case 1:
        g2.beginPath();
        g2.arc(0, my - mw * 0.2, mw, 0.1, Math.PI - 0.1);
        g2.closePath();
        g2.fill();
        g2.fillStyle = "#fff";
        g2.fillRect(-mw * 0.7, my - mw * 0.2, mw * 1.4, mw * 0.28);
        break;
      case 2:
        g2.beginPath();
        g2.ellipse(0, my + mw * 0.2, mw * 0.45, mw * 0.6, 0, 0, TAU);
        g2.fill();
        break;
      case 3:
        g2.beginPath();
        g2.moveTo(-mw * 0.6, my + mw * 0.2);
        g2.quadraticCurveTo(0, my + mw * 0.5, mw * 0.8, my - mw * 0.1);
        g2.stroke();
        break;
      case 5:
        g2.beginPath();
        g2.moveTo(-mw * 0.7, my + mw * 0.25);
        g2.lineTo(mw * 0.7, my + mw * 0.25);
        g2.stroke();
        break;
      case 6:
        g2.beginPath();
        g2.arc(0, my - mw * 0.4, mw * 1.1, 0.25, Math.PI - 0.25);
        g2.stroke();
        break;
      case 7:
        g2.beginPath();
        g2.arc(0, my - mw * 0.3, mw, 0.2, Math.PI - 0.2);
        g2.stroke();
        g2.fillStyle = "#ff7a9c";
        g2.beginPath();
        g2.ellipse(mw * 0.25, my + mw * 0.72, mw * 0.3, mw * 0.36, 0, 0, TAU);
        g2.fill();
        break;
      case 8:
        g2.beginPath();
        g2.arc(0, my + mw * 1.1, mw * 0.9, Math.PI * 1.2, Math.PI * 1.8);
        g2.stroke();
        break;
      default:
        g2.beginPath();
        g2.arc(0, my - mw * 0.3, mw, 0.3, Math.PI - 0.3);
        g2.stroke();
    }
  }
  function beanBadge(g2, x, y, r, p, o) {
    g2.fillStyle = shade(COLORS[p.color], -0.5);
    g2.beginPath();
    g2.arc(x, y, r, 0, TAU);
    g2.fill();
    g2.save();
    g2.beginPath();
    g2.arc(x, y, r * 0.92, 0, TAU);
    g2.clip();
    drawBean(g2, x, y + r * 1.25, r * 2.3, COLORS[p.color], p.face, Object.assign({ shadow: false }, o));
    g2.restore();
  }

  // src/screen/games/common.js
  var BOT_NAMES = ["Bolt", "Pip", "Dot", "Moss", "Juno", "Rex", "Kiki", "Zed", "Nova", "Taco", "Ziggy", "Biscuit"];
  function makeBots(n, humans) {
    const used = humans.map((p) => p.color), names = shuffle(BOT_NAMES.slice()), out = [];
    for (let i = 0; i < n; i++) {
      let c = 0;
      while (c < 8 && used.indexOf(c) >= 0) c++;
      if (c > 7) c = i % 8;
      used.push(c);
      out.push({ id: "cpu" + i, bot: true, name: names[i], color: c, face: (i * 3 + 1) % 8, in: { x: 0, y: 0, b: {}, px: 0.5, py: 0.5 }, pts: 0, connected: true });
    }
    return out;
  }
  function scoreStrip(g2, list, val, y, sub) {
    const n = list.length, w = Math.min(310, (W - 100) / n), x0 = W / 2 - n * w / 2;
    y = y == null ? 24 : y;
    list.forEach((p, i) => {
      const x = x0 + i * w;
      fillRR(g2, x + 6, y, w - 12, 78, 26, "rgba(12,10,34,0.66)");
      beanBadge(g2, x + 50, y + 39, 29, p, p.connected === false ? { mood: "sad" } : null);
      textFit(g2, p.name, x + 88, y + 25, w - 190, 23, rgba(CREAM, 0.78), "left", 500);
      if (sub) textFit(g2, sub(p), x + 88, y + 54, w - 190, 22, rgba(CREAM, 0.55), "left", 500);
      text(g2, String(val(p)), x + w - 28, y + 41, 42, p.connected === false ? rgba(CREAM, 0.4) : CREAM, "right", 700);
    });
  }
  function rank(list, score, label, lowIsBest) {
    return list.slice().sort((a, b) => lowIsBest ? score(a) - score(b) : score(b) - score(a)).map((p) => ({ p, label: label ? label(p) : String(score(p)) }));
  }
  function banner(g2, s, y, size, color, bg) {
    const w = Math.min(W - 200, s.length * size * 0.56 + 120);
    fillRR(g2, W / 2 - w / 2, y - size * 0.85, w, size * 1.7, size * 0.85, bg || "rgba(12,10,34,0.72)");
    textFit(g2, s, W / 2, y + size * 0.04, w - 60, size, color || CREAM, "center", 700);
  }
  function stageBg(key, top, bottom, floorY, floorTop, floorBottom) {
    return sprite("stagebg:" + key, 480, 270, (k, w, h) => {
      k.fillStyle = vgrad(k, 0, h, [0, top, 1, bottom]);
      k.fillRect(0, 0, w, h);
      if (floorY != null) {
        const fy = floorY / H * h;
        k.fillStyle = vgrad(k, fy, h, [0, floorTop, 1, floorBottom]);
        k.fillRect(0, fy, w, h - fy);
      }
    });
  }
  var pcolor = (p) => COLORS[p.color];
  var pressed = (m) => m.t === "b" && m.d && (m.b === "a" || m.b === "l" || m.b === "r") || m.t === "s" || m.t === "k" && m.v > 0.55 || m.t === "q";

  // src/screen/games/quickdraw.js
  var ROUNDS = 5;
  var QuickDraw = class {
    constructor(api) {
      this.api = api;
      this.humans = api.players;
      this.all = this.humans.concat(makeBots(this.humans.length < 2 ? 2 : 0, this.humans));
      this.all.forEach((p) => {
        p.q = { pts: 0, best: 9, foul: false, hit: 0, bob: rand(6) };
      });
      this.round = 0;
      this.fx = new Particles(160);
      this.t = 0;
      this.next();
    }
    layout() {
      return { l: "tap", o: { title: "Quick Draw", label: "HIT!", hint: "Hit only when the TV says GO", shake: false } };
    }
    next() {
      this.round++;
      this.state = "wait";
      this.t = 0;
      this.goAt = rand(2, 5);
      this.decoyAt = Math.random() < 0.5 ? rand(0.9, this.goAt - 0.6) : -1;
      this.decoy = pick(["NOT YET", "HOLD IT", "STEADY", "ALMOST"]);
      this.winner = null;
      this.all.forEach((p) => {
        p.q.foul = false;
        p.q.hit = 0;
        if (p.bot) {
          p.q.react = rand(0.26, 0.5);
          p.q.early = Math.random() < 0.07 ? rand(0.5, this.goAt) : -1;
        }
      });
    }
    press(p) {
      const q2 = p.q;
      if (q2.foul || this.state === "show") return;
      if (this.state === "wait") {
        q2.foul = true;
        this.api.sfx.buzz();
        this.api.rumble(p, 250);
        if (this.all.every((x) => x.q.foul)) this.finishRound(null);
        return;
      }
      if (this.state === "go" && !this.winner) {
        this.winner = p;
        q2.hit = this.t - this.goAt;
        q2.pts++;
        q2.best = Math.min(q2.best, q2.hit);
        this.api.sfx.coin();
        this.api.rumble(p, 120);
        shake(10);
        const i = this.all.indexOf(p);
        this.fx.burst(this.px(i), 640, 26, { colors: CONFETTI, speed: 520, g: 700, life: 1.2, shape: "s", size: 16 });
        this.finishRound(p);
      }
    }
    finishRound() {
      this.state = "show";
      this.showT = 2.1;
    }
    input(p, m) {
      if (pressed(m)) this.press(p);
    }
    px(i) {
      const n = this.all.length, sp = Math.min(300, 1560 / n);
      return W / 2 - (n - 1) * sp / 2 + i * sp;
    }
    update(dt) {
      this.t += dt;
      this.fx.update(dt);
      if (this.state === "wait") {
        this.all.forEach((p) => {
          if (p.bot && p.q.early > 0 && this.t > p.q.early && !p.q.foul) this.press(p);
        });
        if (this.state === "wait" && this.t >= this.goAt) {
          this.state = "go";
          this.api.sfx.count(0);
          this.humans.forEach((p) => this.api.rumble(p, 60));
        }
      } else if (this.state === "go") {
        this.all.forEach((p) => {
          if (p.bot && !p.q.foul && this.t - this.goAt > p.q.react) this.press(p);
        });
        if (this.state === "go" && this.t - this.goAt > 2.5) this.finishRound(null);
      } else if (this.state === "show") {
        this.showT -= dt;
        if (this.showT <= 0) {
          if (this.round >= ROUNDS) {
            const rows = this.all.slice().sort((a, b) => b.q.pts - a.q.pts || a.q.best - b.q.best).map((p) => ({ p, label: p.q.pts + (p.q.pts === 1 ? " win" : " wins") + (p.q.best < 9 ? ", best " + p.q.best.toFixed(3) + " s" : "") }));
            this.api.end(rows, "Quick Draw results");
          } else this.next();
        }
      }
    }
    draw(g2) {
      const go = this.state === "go" || this.state === "show" && this.winner;
      g2.drawImage(stageBg(go ? "qd-go" : "qd", go ? "#0d5a3a" : "#2a1a52", go ? "#083b27" : "#150f33", 720, go ? "#0f6a45" : "#3a2a6e", go ? "#0a4a31" : "#221848"), 0, 0, W, H);
      const decoyOn = this.state === "wait" && this.decoyAt > 0 && this.t > this.decoyAt && this.t < this.decoyAt + 0.7;
      const label = this.state === "wait" ? decoyOn ? this.decoy : "Wait for it" : this.state === "go" ? "GO!" : this.winner ? this.winner.name + " wins the round" : "Nobody got it";
      const bg = this.state === "go" ? "#2EE6A6" : decoyOn ? "#FF9F1C" : "rgba(12,10,34,0.7)";
      const sw = 1100, sh = 240, pulse = this.state === "go" ? 1 + Math.sin(this.t * 30) * 0.02 : 1;
      g2.save();
      g2.translate(W / 2, 300);
      g2.scale(pulse, pulse);
      fillRR(g2, -sw / 2, -sh / 2, sw, sh, 60, bg);
      textFit(g2, label, 0, 8, sw - 120, this.state === "go" ? 190 : 110, this.state === "go" || decoyOn ? INK : CREAM, "center", 700);
      g2.restore();
      text(g2, "Round " + this.round + " of " + ROUNDS, W / 2, 468, 34, rgba(CREAM, 0.7), "center", 500);
      this.all.forEach((p, i) => {
        const x = this.px(i), q2 = p.q, win = this.winner === p;
        oval(g2, x, 880, 120, 30, "rgba(0,0,0,0.3)");
        fillRR(g2, x - 100, 800, 200, 90, 26, win ? pcolor(p) : "#3d2f7a");
        circle(g2, x, 800, 34, q2.foul ? "#FF5D73" : win ? "#fff" : "#5b4db0");
        ring(g2, x, 800, 34, "rgba(0,0,0,0.25)", 6);
        drawBean(g2, x, 790 - (win ? Math.abs(Math.sin(this.t * 9)) * 40 : Math.sin(this.t * 2 + q2.bob) * 4), 190, pcolor(p), p.face, { mood: q2.foul ? "shock" : win ? "happy" : void 0, shadow: false, arms: win ? [-2.3, -0.8] : void 0 });
        textFit(g2, p.name, x, 925, 240, 30, CREAM, "center", 700);
        if (q2.foul) fillRR(g2, x - 96, 540, 192, 50, 25, "#FF5D73"), text(g2, "Too early", x, 566, 28, INK, "center", 700);
        else if (win) fillRR(g2, x - 96, 540, 192, 50, 25, SUN), text(g2, q2.hit.toFixed(3) + " s", x, 566, 28, INK, "center", 700);
      });
      this.fx.draw(g2);
      scoreStrip(g2, this.all, (p) => p.q.pts, 968);
    }
  };
  var quickdraw_default = {
    id: "quickdraw",
    name: "Quick Draw",
    blurb: "Hit your button the instant the sign says GO. Jump the gun and you sit the round out.",
    min: 1,
    max: 8,
    kind: "party",
    onDrop: "continue",
    howto: [["tap", "Watch the sign on the TV"], ["tap", "Hit your big button the moment it says GO"], ["hold", "Too early and you are out for that round"]],
    cover(g2, w, h, t) {
      g2.fillStyle = "#2a1a52";
      g2.fillRect(0, 0, w, h);
      g2.fillStyle = "#3a2a6e";
      g2.fillRect(0, h * 0.7, w, h * 0.3);
      const k = 1 + Math.sin(t * 6) * 0.03;
      g2.save();
      g2.translate(w / 2, h * 0.34);
      g2.scale(k, k);
      fillRR(g2, -w * 0.3, -h * 0.17, w * 0.6, h * 0.34, h * 0.08, "#2EE6A6");
      text(g2, "GO!", 0, h * 0.012, h * 0.26, INK, "center", 700);
      g2.restore();
      drawBean(g2, w * 0.3, h * 0.93, h * 0.36, "#45C4F9", 5, {});
      drawBean(g2, w * 0.5, h * 0.95 - Math.abs(Math.sin(t * 6)) * h * 0.06, h * 0.4, "#FFD23F", 1, { mood: "happy", arms: [-2.3, -0.8] });
      drawBean(g2, w * 0.7, h * 0.93, h * 0.36, "#FF5D73", 2, { mood: "shock" });
    },
    create: (api) => new QuickDraw(api)
  };

  // src/screen/games/dash.js
  var X0 = 250;
  var X1 = 1730;
  var DIST = 100;
  var Dash = class {
    constructor(api) {
      this.api = api;
      this.humans = api.players;
      this.all = this.humans.concat(makeBots(Math.max(0, Math.min(4, 4 - this.humans.length)), this.humans));
      this.all.forEach((p) => {
        p.r = { d: 0, e: 0, last: "", step: rand(6), time: 0, done: false, pace: rand(0.6, 0.86), wob: rand(6) };
      });
      this.t = 0;
      this.fx = new Particles(120);
      this.order = [];
      this.over = 0;
    }
    layout() {
      return { l: "dash", o: { title: "Shake Dash" } };
    }
    input(p, m) {
      const r = p.r;
      if (r.done) return;
      if (m.t === "b" && m.d && (m.b === "l" || m.b === "r") && m.b !== r.last) {
        r.last = m.b;
        r.e = clamp(r.e + 0.16, 0, 1);
      } else if (m.t === "b" && m.d && m.b === "a") {
        r.e = clamp(r.e + 0.1, 0, 1);
      } else if (m.t === "k") r.e = Math.max(r.e, clamp(m.v * 1.15, 0, 1));
    }
    update(dt) {
      this.t += dt;
      this.fx.update(dt);
      this.all.forEach((p, i) => {
        const r = p.r;
        if (r.done) {
          r.step += dt * 3;
          return;
        }
        if (p.bot) r.e = clamp(r.pace + Math.sin(this.t * 1.7 + r.wob) * 0.12, 0, 1);
        const v = 2.2 + r.e * 8.4;
        r.d += v * dt * (r.e > 0.03 ? 1 : 0.15);
        r.e = Math.max(0, r.e - dt * (p.bot ? 0 : 0.85));
        r.step += dt * (6 + r.e * 16);
        if (r.e > 0.5 && Math.random() < 0.3) this.fx.emit({ x: this.rx(r) - 30, y: this.ly(i) - 6, vx: -rand(60, 160), vy: -rand(20, 90), life: 0.4, size: rand(8, 16), color: "rgba(255,240,220,0.6)", g: 200 });
        if (r.d >= DIST) {
          r.d = DIST;
          r.done = true;
          r.time = this.t;
          this.order.push(p);
          this.api.sfx.coin();
          this.api.rumble(p, 200);
          if (this.order.length === 1) this.api.sfx.cheer();
        }
      });
      if (!this.over && (this.order.length === this.all.length || this.t > 40 || this.humans.every((p) => p.r.done) && this.order.length >= 1 && this.t - this.humans.reduce((a, p) => Math.max(a, p.r.time), 0) > 2.5)) this.over = 1.6;
      if (this.over) {
        this.over -= dt;
        if (this.over <= 0) {
          const rest = this.all.filter((p) => !p.r.done).sort((a, b) => b.r.d - a.r.d);
          this.api.end(this.order.concat(rest).map((p) => ({ p, label: p.r.done ? fmtTime(p.r.time) + " s" : Math.floor(p.r.d) + " m" })), "Shake Dash results");
          this.over = 99;
        }
      }
    }
    rx(r) {
      return X0 + (X1 - X0) * (r.d / DIST);
    }
    ly(i) {
      const n = this.all.length, top = 330, lh = Math.min(150, 640 / n);
      return top + lh * (i + 0.82);
    }
    draw(g2) {
      const n = this.all.length, lh = Math.min(150, 640 / n), top = 330;
      g2.drawImage(sprite("dash-bg", 480, 270, (k, w, h) => {
        k.fillStyle = vgrad(k, 0, h * 0.3, [0, "#45C4F9", 1, "#bfe9ff"]);
        k.fillRect(0, 0, w, h * 0.3);
        k.fillStyle = "#2b3a67";
        k.fillRect(0, h * 0.16, w, h * 0.14);
        for (let i = 0; i < 420; i++) {
          k.fillStyle = ["#FF5D73", "#FFD23F", "#2EE6A6", "#FFF7E6", "#B388FF"][i % 5];
          k.fillRect(i * 37 % w, h * 0.165 + i * 13 % 34, 3, 3);
        }
        k.fillStyle = "#1f8a4c";
        k.fillRect(0, h * 0.3, w, h * 0.7);
      }), 0, 0, W, H);
      fillRR(g2, 90, top - 6, W - 180, lh * n + 12, 26, "#d2553a");
      for (let i = 0; i <= n; i++) line(g2, 100, top + lh * i, W - 100, top + lh * i, "rgba(255,255,255,0.75)", 5, "butt");
      for (let m = 0; m <= 100; m += 25) {
        const x = X0 + (X1 - X0) * m / DIST;
        line(g2, x, top, x, top + lh * n, m === 100 ? "#fff" : "rgba(255,255,255,0.35)", m === 100 ? 14 : 4, "butt");
        text(g2, m === 0 ? "Start" : m === 100 ? "Finish" : m + " m", x, top - 30, 26, rgba(CREAM, 0.9), "center", 700);
      }
      this.fx.draw(g2);
      this.all.forEach((p, i) => {
        const r = p.r, y = this.ly(i), s = Math.min(150, lh * 1.05);
        beanBadge(g2, 150, y - s * 0.38, Math.min(34, lh * 0.3), p);
        textFit(g2, p.name, 150, y - 2, 150, 20, CREAM, "center", 700);
        drawBean(g2, this.rx(r), y, s, pcolor(p), p.face, { step: r.step, squash: Math.sin(r.step * 2) * 0.06, mood: r.done ? "happy" : r.e > 0.7 ? "angry" : void 0, look: 1, arms: r.done ? [-2.3, -0.8] : [Math.sin(r.step) * 0.9 + 1.6, -Math.sin(r.step) * 0.9 + 1.6] });
        if (r.done) {
          const pl = this.order.indexOf(p);
          fillRR(g2, X1 + 30, y - s * 0.62, 150, 50, 25, pl === 0 ? SUN : "rgba(12,10,34,0.7)");
          text(g2, ORD[pl] + "  " + fmtTime(r.time), X1 + 105, y - s * 0.62 + 27, 24, pl === 0 ? INK : CREAM, "center", 700);
        }
      });
      banner(g2, this.t < 1.2 ? "Shake or tap L and R!" : fmtTime(this.t) + " s", 150, 54, CREAM);
    }
  };
  var dash_default = {
    id: "dash",
    name: "Shake Dash",
    blurb: "A 100 meter sprint. Shake your phone, or tap L and R in turn, as fast as you can.",
    min: 1,
    max: 8,
    kind: "party",
    onDrop: "continue",
    howto: [["shake", "Shake your phone to run"], ["tap", "Or tap L and R in turn"], ["tap", "First bean over the line wins"]],
    cover(g2, w, h, t) {
      g2.fillStyle = "#8fd8ff";
      g2.fillRect(0, 0, w, h * 0.4);
      g2.fillStyle = "#1f8a4c";
      g2.fillRect(0, h * 0.4, w, h * 0.6);
      g2.fillStyle = "#d2553a";
      g2.fillRect(0, h * 0.5, w, h * 0.42);
      for (let i = 0; i < 4; i++) {
        g2.fillStyle = "rgba(255,255,255,0.7)";
        g2.fillRect(0, h * (0.5 + i * 0.14), w, h * 0.012);
      }
      const cols = ["#FFD23F", "#45C4F9", "#FF5D73"];
      for (let i = 0; i < 3; i++) {
        const x = w * (0.28 + i * 0.2) + Math.sin(t * 3 + i * 2) * w * 0.03;
        drawBean(g2, x, h * (0.66 + i * 0.13), h * 0.3, cols[i], i + 1, { step: t * 14 + i * 2, look: 1, arms: [Math.sin(t * 14 + i) + 1.6, -Math.sin(t * 14 + i) + 1.6] });
      }
    },
    create: (api) => new Dash(api)
  };

  // src/screen/games/sumo.js
  var CX = W / 2;
  var CY = 590;
  var SQ = 0.6;
  var R0 = 430;
  var R1 = 215;
  var BR = 52;
  var WIN = 3;
  var Sumo = class {
    constructor(api) {
      this.api = api;
      this.humans = api.players;
      this.all = this.humans.concat(makeBots(this.humans.length < 2 ? 2 : this.humans.length < 3 ? 1 : 0, this.humans));
      this.all.forEach((p) => {
        p.s = { pts: 0 };
      });
      this.fx = new Particles(200);
      this.round = 0;
      this.newRound();
    }
    layout() {
      return { l: "stick", o: { title: "Bean Sumo", tilt: true, btns: [{ id: "a", label: "DASH" }], hint: "Drag the stick to move" } };
    }
    newRound() {
      this.round++;
      this.t = 0;
      this.R = R0;
      this.state = "play";
      this.endT = 0;
      this.outs = [];
      const n = this.all.length;
      this.all.forEach((p, i) => {
        const a = i / n * TAU - Math.PI / 2;
        Object.assign(p.s, { x: Math.cos(a) * R0 * 0.62, y: Math.sin(a) * R0 * 0.62, vx: 0, vy: 0, out: false, fall: 0, cd: 0, dashT: 0, fx: Math.cos(a + Math.PI), fy: Math.sin(a + Math.PI), hitBy: null, think: rand(0.5) });
      });
    }
    input(p, m) {
      if (m.t === "b" && m.d && m.b === "a") this.dash(p);
    }
    dash(p) {
      const s = p.s;
      if (s.out || s.cd > 0 || this.state !== "play") return;
      s.cd = 1.5;
      s.dashT = 0.22;
      s.vx += s.fx * 620;
      s.vy += s.fy * 620;
      this.api.sfx.whoosh();
      this.api.rumble(p, 30);
    }
    bot(p, dt) {
      const s = p.s;
      s.think -= dt;
      if (s.think > 0) return;
      s.think = rand(0.12, 0.3);
      let best = null, bd = 1e9;
      this.all.forEach((o) => {
        if (o !== p && !o.s.out) {
          const d = Math.hypot(o.s.x - s.x, o.s.y - s.y);
          if (d < bd) {
            bd = d;
            best = o;
          }
        }
      });
      const r = Math.hypot(s.x, s.y);
      let tx = 0, ty = 0;
      if (r > this.R * 0.72) {
        tx = -s.x / r;
        ty = -s.y / r;
      } else if (best) {
        tx = (best.s.x - s.x) / (bd || 1);
        ty = (best.s.y - s.y) / (bd || 1);
        if (bd < 190 && Math.random() < 0.5) {
          p.in.x = tx;
          p.in.y = -ty;
          s.fx = tx;
          s.fy = ty;
          this.dash(p);
        }
      }
      p.in.x = clamp(tx + rand(-0.25, 0.25), -1, 1);
      p.in.y = clamp(-ty + rand(-0.25, 0.25), -1, 1);
    }
    update(dt) {
      this.t += dt;
      this.fx.update(dt);
      if (this.state === "play") this.R = Math.max(R1, R0 - Math.max(0, this.t - 6) * 7.5);
      const alive = this.all.filter((p) => !p.s.out);
      this.all.forEach((p) => {
        const s = p.s;
        if (s.out) {
          s.fall += dt;
          return;
        }
        if (p.bot) this.bot(p, dt);
        const ix = p.in.x, iy = -p.in.y, m = Math.hypot(ix, iy);
        if (m > 0.15) {
          s.fx = ix / m;
          s.fy = iy / m;
        }
        const acc = this.state === "play" ? 1500 : 0;
        s.vx += ix * acc * dt;
        s.vy += iy * acc * dt;
        const fr = Math.pow(0.07, dt);
        s.vx *= fr;
        s.vy *= fr;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.cd = Math.max(0, s.cd - dt);
        s.dashT = Math.max(0, s.dashT - dt);
      });
      for (let i = 0; i < alive.length; i++) for (let j = i + 1; j < alive.length; j++) {
        const a = alive[i].s, b = alive[j].s, dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
        if (d < BR * 2 && d > 0.01) {
          const nx = dx / d, ny = dy / d, ov = BR * 2 - d;
          a.x -= nx * ov / 2;
          a.y -= ny * ov / 2;
          b.x += nx * ov / 2;
          b.y += ny * ov / 2;
          const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (rv < 0) {
            const pa = a.dashT > 0 ? 1.7 : 1, pb = b.dashT > 0 ? 1.7 : 1, imp = -rv * 0.98;
            a.vx -= nx * imp * pb;
            a.vy -= ny * imp * pb;
            b.vx += nx * imp * pa;
            b.vy += ny * imp * pa;
            a.hitBy = alive[j];
            b.hitBy = alive[i];
            if (imp > 160) {
              this.api.sfx.hit();
              shake(Math.min(14, imp / 50));
              this.fx.burst(CX + (a.x + b.x) / 2, CY + (a.y + b.y) / 2 * SQ - 60, 10, { color: "#fff", speed: 320, life: 0.4, size: 10, g: 0 });
              this.api.rumble(alive[i], 60);
              this.api.rumble(alive[j], 60);
            }
          }
        }
      }
      alive.forEach((p) => {
        const s = p.s;
        if (Math.hypot(s.x, s.y) > this.R + BR * 0.2) {
          s.out = true;
          s.fall = 0;
          this.outs.push(p);
          this.api.sfx.splash();
          this.api.rumble(p, 300);
          this.fx.burst(CX + s.x, CY + s.y * SQ, 22, { color: "#bfe9ff", speed: 420, life: 0.8, size: 14, g: 900, a0: -Math.PI, spread: Math.PI });
        }
      });
      if (this.state === "play") {
        const left = this.all.filter((p) => !p.s.out);
        if (left.length <= 1) {
          this.state = "end";
          this.endT = 2.4;
          this.winner = left[0] || this.outs[this.outs.length - 1];
          if (this.winner) {
            this.winner.s.pts++;
            this.api.sfx.win();
          }
        }
      } else {
        this.endT -= dt;
        if (this.endT <= 0) {
          const top = Math.max.apply(null, this.all.map((p) => p.s.pts));
          if (top >= WIN || this.round >= 5) this.api.end(this.all.slice().sort((a, b) => b.s.pts - a.s.pts).map((p) => ({ p, label: p.s.pts + (p.s.pts === 1 ? " round" : " rounds") })), "Bean Sumo results");
          else this.newRound();
        }
      }
    }
    draw(g2) {
      g2.drawImage(sprite("sumo-bg", 480, 270, (k, w, h) => {
        k.fillStyle = vgrad(k, 0, h, [0, "#0e4c7a", 1, "#062a4a"]);
        k.fillRect(0, 0, w, h);
        k.strokeStyle = "rgba(255,255,255,0.07)";
        k.lineWidth = 2;
        for (let i = 0; i < 9; i++) {
          k.beginPath();
          k.ellipse(w / 2, h * 0.56, 60 + i * 34, (60 + i * 34) * 0.6, 0, 0, TAU);
          k.stroke();
        }
      }), 0, 0, W, H);
      const R = this.R;
      oval(g2, CX, CY + 46, R + 10, (R + 10) * SQ, "rgba(0,0,0,0.35)");
      oval(g2, CX, CY + 34, R, R * SQ, "#a8552b");
      oval(g2, CX, CY, R, R * SQ, "#f4c98a");
      oval(g2, CX, CY, R * 0.86, R * 0.86 * SQ, "#f8d9a6");
      g2.strokeStyle = "#d98b4a";
      g2.lineWidth = 10;
      g2.beginPath();
      g2.ellipse(CX, CY, R * 0.6, R * 0.6 * SQ, 0, 0, TAU);
      g2.stroke();
      if (this.state === "play" && this.t > 6 && this.R > R1) {
        g2.strokeStyle = "rgba(255,93,115," + (0.4 + Math.sin(this.t * 8) * 0.3) + ")";
        g2.lineWidth = 8;
        g2.beginPath();
        g2.ellipse(CX, CY, R, R * SQ, 0, 0, TAU);
        g2.stroke();
      }
      const order = this.all.slice().sort((a, b) => a.s.y - b.s.y);
      order.forEach((p) => {
        const s = p.s, x = CX + s.x, y = CY + s.y * SQ;
        if (s.out) {
          if (s.fall < 0.7) {
            const k = 1 - s.fall / 0.7;
            drawBean(g2, x, y + s.fall * 260, 150 * k, pcolor(p), p.face, { mood: "shock", shadow: false, rot: s.fall * 5, alpha: k });
          }
          return;
        }
        if (s.cd <= 0) ring(g2, x, y, 62, rgba(pcolor(p), 0.5), 5);
        const sp = Math.hypot(s.vx, s.vy);
        drawBean(g2, x, y, 150, pcolor(p), p.face, { step: this.t * (4 + sp / 40), squash: s.dashT > 0 ? 0.25 : 0, look: clamp(s.fx, -1, 1), lookY: clamp(s.fy, -1, 1), mood: this.winner === p && this.state === "end" ? "happy" : s.dashT > 0 ? "angry" : void 0 });
        textFit(g2, p.name, x, y - 172, 200, 26, CREAM, "center", 700);
      });
      this.fx.draw(g2);
      scoreStrip(g2, this.all, (p) => p.s.pts, 24);
      if (this.state === "end") banner(g2, this.winner ? this.winner.name + " wins round " + this.round : "Nobody wins", 200, 64, INK, SUN);
      else if (this.t < 2) banner(g2, "Round " + this.round + ": knock them off!", 200, 56, CREAM);
      text(g2, "First to " + WIN + " rounds", W / 2, 1040, 28, rgba(CREAM, 0.6), "center", 500);
    }
  };
  var sumo_default = {
    id: "sumo",
    name: "Bean Sumo",
    blurb: "Bump the other beans off the platform before it shrinks under your feet.",
    min: 1,
    max: 8,
    kind: "party",
    onDrop: "continue",
    howto: [["stick", "Drag the stick to move, or tilt the phone held flat"], ["tap", "DASH gives a hard shove, then needs a breather"], ["hold", "Last bean on the platform wins the round"]],
    cover(g2, w, h, t) {
      g2.fillStyle = "#0e4c7a";
      g2.fillRect(0, 0, w, h);
      oval(g2, w / 2, h * 0.7, w * 0.4, h * 0.26, "#a8552b");
      oval(g2, w / 2, h * 0.64, w * 0.4, h * 0.26, "#f4c98a");
      const k = Math.sin(t * 5) * w * 0.02;
      drawBean(g2, w * 0.38 + k, h * 0.74, h * 0.42, "#FF5D73", 5, { look: 1, mood: "angry", squash: 0.1 });
      drawBean(g2, w * 0.6 + k * 1.6, h * 0.72, h * 0.42, "#2EE6A6", 2, { look: -1, mood: "shock", rot: 0.18 });
    },
    create: (api) => new Sumo(api)
  };

  // src/screen/games/trail.js
  var AX = 80;
  var AY = 130;
  var AW = 1760;
  var AH = 830;
  var CELL = 8;
  var GW = AW / CELL;
  var GH = Math.floor(AH / CELL);
  var ROUNDS2 = 3;
  var Trail = class {
    constructor(api) {
      this.api = api;
      this.humans = api.players;
      this.all = this.humans.concat(makeBots(Math.max(0, 3 - this.humans.length), this.humans));
      this.all.forEach((p) => {
        p.tr = { pts: 0 };
      });
      this.cv = document.createElement("canvas");
      this.cv.width = AW;
      this.cv.height = AH;
      this.k = this.cv.getContext("2d");
      this.own = new Uint8Array(GW * GH);
      this.stamp = new Float32Array(GW * GH);
      this.fx = new Particles(200);
      this.round = 0;
      this.newRound();
    }
    layout() {
      return { l: "lr", o: { title: "Trail Blazers", hint: "Hold a side to turn. Do not touch any trail." } };
    }
    newRound() {
      this.round++;
      this.t = 0;
      this.state = "play";
      this.dead = [];
      this.endT = 0;
      this.own.fill(0);
      this.k.clearRect(0, 0, AW, AH);
      const n = this.all.length;
      this.all.forEach((p, i) => {
        const a = i / n * TAU + 0.4;
        Object.assign(p.tr, { x: AW / 2 + Math.cos(a) * 300, y: AH / 2 + Math.sin(a) * 250, a: a + Math.PI / 2, alive: true, gap: 0, nextGap: rand(1.6, 3), think: 0, turn: 0 });
      });
    }
    input() {
    }
    free(x, y, a, me) {
      let d = 0;
      for (let s = 0; s < 30; s++) {
        x += Math.cos(a) * 10;
        y += Math.sin(a) * 10;
        const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL);
        if (cx < 0 || cy < 0 || cx >= GW || cy >= GH) break;
        const i = cy * GW + cx;
        if (this.own[i] && (this.own[i] !== me || this.t - this.stamp[i] > 0.3)) break;
        d++;
      }
      return d;
    }
    update(dt) {
      this.t += dt;
      this.fx.update(dt);
      if (this.state === "end") {
        this.endT -= dt;
        if (this.endT <= 0) {
          if (this.round >= ROUNDS2) this.api.end(this.all.slice().sort((a, b) => b.tr.pts - a.tr.pts).map((p) => ({ p, label: p.tr.pts + " points" })), "Trail Blazers results");
          else this.newRound();
        }
        return;
      }
      if (this.t < 1) return;
      const speed = Math.min(360, 240 + this.t * 4), k = this.k;
      this.all.forEach((p, idx) => {
        const s = p.tr;
        if (!s.alive) return;
        let turn = (p.in.b.r ? 1 : 0) - (p.in.b.l ? 1 : 0);
        if (!turn && Math.abs(p.in.x) > 0.3) turn = p.in.x > 0 ? 1 : -1;
        if (p.bot) {
          s.think -= dt;
          if (s.think <= 0) {
            s.think = 0.08;
            const f = [-1, 0, 1].map((d) => this.free(s.x, s.y, s.a + d * 0.5, idx + 1) + (d === 0 ? 1.5 : 0) + Math.random() * 0.6);
            s.turn = f[0] > f[1] && f[0] >= f[2] ? -1 : f[2] > f[1] ? 1 : 0;
          }
          turn = s.turn;
        }
        s.a += turn * 3.1 * dt;
        s.nextGap -= dt;
        if (s.nextGap <= 0) {
          s.gap = 0.26;
          s.nextGap = rand(2.2, 3.8);
        }
        if (s.gap > 0) s.gap -= dt;
        let rem = speed * dt;
        while (rem > 0 && s.alive) {
          const st = Math.min(4, rem);
          rem -= st;
          const ox2 = s.x, oy2 = s.y;
          s.x += Math.cos(s.a) * st;
          s.y += Math.sin(s.a) * st;
          const cx = Math.floor(s.x / CELL), cy = Math.floor(s.y / CELL);
          if (cx < 0 || cy < 0 || cx >= GW || cy >= GH) {
            this.kill(p);
            break;
          }
          const i = cy * GW + cx;
          if (this.own[i] && (this.own[i] !== idx + 1 || this.t - this.stamp[i] > 0.3)) {
            this.kill(p);
            break;
          }
          if (s.gap <= 0) {
            if (!this.own[i]) {
              this.own[i] = idx + 1;
              this.stamp[i] = this.t;
            }
            k.strokeStyle = pcolor(p);
            k.lineWidth = 11;
            k.lineCap = "round";
            k.beginPath();
            k.moveTo(ox2, oy2);
            k.lineTo(s.x, s.y);
            k.stroke();
          }
        }
      });
      const alive = this.all.filter((p) => p.tr.alive);
      if (alive.length <= 1) {
        this.state = "end";
        this.endT = 2.4;
        this.winner = alive[0] || this.dead[this.dead.length - 1];
        this.dead.forEach((p, i) => {
          p.tr.pts += i;
        });
        if (alive[0]) alive[0].tr.pts += this.all.length - 1 + 1;
        this.api.sfx.win();
      }
    }
    kill(p) {
      const s = p.tr;
      s.alive = false;
      this.dead.push(p);
      this.api.sfx.crash();
      this.api.rumble(p, 350);
      shake(12);
      this.fx.burst(AX + s.x, AY + s.y, 28, { color: pcolor(p), speed: 460, life: 0.9, size: 14, g: 0, drag: 0.94 });
    }
    draw(g2) {
      g2.fillStyle = "#0c0b22";
      g2.fillRect(0, 0, W, H);
      fillRR(g2, AX - 12, AY - 12, AW + 24, AH + 24, 30, "#2E236C");
      fillRR(g2, AX, AY, AW, AH, 20, "#120f30");
      g2.strokeStyle = "rgba(255,255,255,0.045)";
      g2.lineWidth = 2;
      g2.beginPath();
      for (let x = AX + 80; x < AX + AW; x += 80) {
        g2.moveTo(x, AY);
        g2.lineTo(x, AY + AH);
      }
      for (let y = AY + 80; y < AY + AH; y += 80) {
        g2.moveTo(AX, y);
        g2.lineTo(AX + AW, y);
      }
      g2.stroke();
      g2.drawImage(this.cv, AX, AY);
      this.all.forEach((p) => {
        const s = p.tr, x = AX + s.x, y = AY + s.y;
        if (!s.alive) return;
        circle(g2, x, y, 17, "#fff");
        circle(g2, x, y, 12, pcolor(p));
        if (this.t < 2.2) {
          beanBadge(g2, x, y - 58, 30, p);
          textFit(g2, p.name, x, y - 104, 220, 26, CREAM, "center", 700);
          g2.strokeStyle = pcolor(p);
          g2.lineWidth = 6;
          g2.beginPath();
          g2.moveTo(x, y);
          g2.lineTo(x + Math.cos(s.a) * 60, y + Math.sin(s.a) * 60);
          g2.stroke();
        }
      });
      this.fx.draw(g2);
      scoreStrip(g2, this.all, (p) => p.tr.pts, 984);
      text(g2, "Round " + this.round + " of " + ROUNDS2, W / 2, 78, 40, rgba(CREAM, 0.85), "center", 700);
      if (this.state === "end") banner(g2, this.winner ? this.winner.name + " survives" : "Everyone crashed", 540, 70, INK, SUN);
      else if (this.t < 1) banner(g2, "Get ready", 540, 70, CREAM);
    }
    destroy() {
      this.cv.width = 1;
      this.cv.height = 1;
    }
  };
  var trail_default = {
    id: "trail",
    name: "Trail Blazers",
    blurb: "Every bean leaves a wall of light behind it. Box the others in and be the last one moving.",
    min: 1,
    max: 8,
    kind: "party",
    onDrop: "continue",
    howto: [["hold", "Hold the left or right button to turn"], ["tap", "Slip through the short gaps in a trail"], ["hold", "Touch a trail or the wall and you are out"]],
    cover(g2, w, h, t) {
      g2.fillStyle = "#120f30";
      g2.fillRect(0, 0, w, h);
      const cs = ["#45C4F9", "#FF5D73", "#FFD23F", "#2EE6A6"];
      g2.lineCap = "round";
      g2.lineWidth = h * 0.035;
      for (let i = 0; i < 4; i++) {
        g2.strokeStyle = cs[i];
        g2.beginPath();
        let x = w * (0.15 + i * 0.2), y = h * (0.85 - i * 0.12);
        g2.moveTo(x, y);
        for (let s = 0; s < 40; s++) {
          const a = Math.sin(s * 0.22 + i * 1.7 + t * 0.6) * 1.2 - 0.5 + i * 0.3;
          x += Math.cos(a) * w * 0.02;
          y += Math.sin(a) * h * 0.022 - h * 6e-3;
          g2.lineTo(x, y);
        }
        g2.stroke();
        circle(g2, x, y, h * 0.035, "#fff");
        circle(g2, x, y, h * 0.024, cs[i]);
      }
    },
    create: (api) => new Trail(api)
  };

  // src/screen/games/target.js
  var TIME = 45;
  var Target = class {
    constructor(api) {
      this.api = api;
      this.humans = api.players;
      this.all = this.humans.concat(makeBots(this.humans.length < 2 ? 1 : 0, this.humans));
      this.all.forEach((p, i) => {
        p.g = { pts: 0, cd: 0, flash: 0, aim: null, wait: rand(0.5, 1) };
        p.in.px = 0.3 + 0.4 * (i / Math.max(1, this.all.length - 1) || 0.5);
        p.in.py = 0.55;
      });
      this.items = [];
      this.pops = [];
      this.fx = new Particles(220);
      this.t = 0;
      this.spawn = 0.3;
      this.done = false;
    }
    layout() {
      return { l: "aim", o: { title: "Target Blast", fire: "FIRE" } };
    }
    add() {
      const r = Math.random();
      if (r < 0.58) this.items.push({ k: "balloon", x: rand(140, W - 140), y: H + 70, vx: 0, vy: -rand(170, 290), r: 62, pts: 1, c: pick(COLORS), ph: rand(6) });
      else if (r < 0.8) {
        const d = Math.random() < 0.5 ? 1 : -1;
        this.items.push({ k: "plate", x: d > 0 ? -60 : W + 60, y: rand(220, 640), vx: d * rand(400, 600), vy: 0, r: 50, pts: 2, ph: 0 });
      } else if (r < 0.89) {
        const d = Math.random() < 0.5 ? 1 : -1;
        this.items.push({ k: "star", x: d > 0 ? -50 : W + 50, y: rand(300, 560), vx: d * rand(640, 820), vy: -rand(200, 380), r: 40, pts: 5, ph: 0, grav: 520 });
      } else this.items.push({ k: "bad", x: rand(160, W - 160), y: H + 70, vx: 0, vy: -rand(150, 230), r: 60, pts: -3, ph: rand(6) });
    }
    fire(p) {
      const s = p.g;
      if (s.cd > 0 || this.done) return;
      s.cd = 0.2;
      s.flash = 0.12;
      const x = p.in.px * W, y = p.in.py * H;
      let best = null, bd = 1e9;
      this.items.forEach((it) => {
        const d = Math.hypot(it.x - x, it.y - y);
        if (d < it.r + 20 && d < bd) {
          bd = d;
          best = it;
        }
      });
      if (best) {
        this.items.splice(this.items.indexOf(best), 1);
        s.pts += best.pts;
        this.pops.push({ x: best.x, y: best.y, t: 0.8, s: (best.pts > 0 ? "+" : "") + best.pts, c: best.pts > 0 ? pcolor(p) : "#FF5D73" });
        this.fx.burst(best.x, best.y, best.k === "star" ? 26 : 14, { color: best.k === "bad" ? "#6b5a8a" : best.c || "#fff", speed: 420, life: 0.6, size: 13, g: 500, shape: best.k === "star" ? "star" : "c" });
        if (best.pts < 0) {
          this.api.sfx.buzz();
          this.api.rumble(p, 250);
        } else {
          this.api.sfx.pop();
          this.api.rumble(p, 35);
          if (best.k === "star") this.api.sfx.coin();
        }
      } else this.api.sfx.tick();
    }
    input(p, m) {
      if (m.t === "b" && m.d && m.b === "a") this.fire(p);
    }
    update(dt) {
      this.t += dt;
      this.fx.update(dt);
      this.all.forEach((p) => {
        p.in.px = clamp(p.in.px, 0.03, 0.97);
        p.in.py = clamp(p.in.py, 0.07, 0.93);
      });
      if (!this.done) {
        this.spawn -= dt;
        if (this.spawn <= 0) {
          this.add();
          this.spawn = rand(0.28, 0.55) - Math.min(0.12, this.t * 3e-3);
        }
      }
      this.items.forEach((it) => {
        if (it.grav) it.vy += it.grav * dt;
        it.x += it.vx * dt + (it.k === "balloon" || it.k === "bad" ? Math.sin(this.t * 2 + it.ph) * 40 * dt : 0);
        it.y += it.vy * dt;
      });
      this.items = this.items.filter((it) => it.y > -140 && it.y < H + 160 && it.x > -160 && it.x < W + 160);
      this.pops.forEach((p) => {
        p.t -= dt;
        p.y -= 70 * dt;
      });
      this.pops = this.pops.filter((p) => p.t > 0);
      this.all.forEach((p) => {
        const s = p.g;
        s.cd = Math.max(0, s.cd - dt);
        s.flash = Math.max(0, s.flash - dt);
        if (p.local) {
        }
        if (p.bot && !this.done) {
          if (!s.aim || this.items.indexOf(s.aim) < 0) {
            const good = this.items.filter((it) => it.pts > 0 && it.y < H - 60 && it.y > 80);
            s.aim = good.length ? pick(good) : null;
          }
          if (s.aim) {
            const x = p.in.px * W, y = p.in.py * H, dx = s.aim.x - x, dy = s.aim.y - y, d = Math.hypot(dx, dy) || 1, sp = Math.min(d, 760 * dt);
            p.in.px = clamp((x + dx / d * sp) / W, 0, 1);
            p.in.py = clamp((y + dy / d * sp) / H, 0, 1);
            s.wait -= dt;
            if (d < 34 && s.wait <= 0) {
              this.fire(p);
              s.wait = rand(0.45, 1);
              s.aim = null;
            }
          }
        }
      });
      if (!this.done && this.t >= TIME) {
        this.done = true;
        this.endT = 1.6;
        this.api.sfx.whistle();
      }
      if (this.done) {
        this.endT -= dt;
        if (this.endT <= 0) {
          this.endT = 99;
          this.api.end(this.all.slice().sort((a, b) => b.g.pts - a.g.pts).map((p) => ({ p, label: p.g.pts + " points" })), "Target Blast results");
        }
      }
    }
    draw(g2) {
      g2.drawImage(sprite("target-bg", 480, 270, (k, w, h) => {
        k.fillStyle = vgrad(k, 0, h, [0, "#1d6fb8", 1, "#7fd0ff"]);
        k.fillRect(0, 0, w, h);
        for (let i = 0; i < 12; i++) {
          k.fillStyle = i % 2 ? "#FF5D73" : "#FFF7E6";
          k.beginPath();
          k.moveTo(i * 40, 0);
          k.lineTo(i * 40 + 40, 0);
          k.lineTo(i * 40 + 40, 30);
          k.quadraticCurveTo(i * 40 + 20, 46, i * 40, 30);
          k.fill();
        }
        k.fillStyle = "#7a4a22";
        k.fillRect(0, h - 26, w, 26);
        k.fillStyle = "#9a6230";
        k.fillRect(0, h - 26, w, 6);
      }), 0, 0, W, H);
      this.items.forEach((it) => {
        if (it.k === "balloon") {
          line(g2, it.x, it.y + it.r, it.x + Math.sin(this.t * 3 + it.ph) * 10, it.y + it.r + 70, "rgba(0,0,0,0.3)", 3);
          oval(g2, it.x, it.y, it.r * 0.84, it.r, it.c);
          oval(g2, it.x - it.r * 0.3, it.y - it.r * 0.36, it.r * 0.16, it.r * 0.26, "rgba(255,255,255,0.45)", -0.4);
        } else if (it.k === "plate") {
          circle(g2, it.x, it.y, it.r, "#FFF7E6");
          circle(g2, it.x, it.y, it.r * 0.7, "#FF5D73");
          circle(g2, it.x, it.y, it.r * 0.4, "#FFF7E6");
          circle(g2, it.x, it.y, it.r * 0.16, "#FF5D73");
        } else if (it.k === "star") {
          g2.save();
          g2.translate(it.x, it.y);
          g2.rotate(this.t * 6);
          star(g2, 0, 0, it.r * 1.25, SUN);
          g2.restore();
          circle(g2, it.x - 9, it.y - 3, 4, INK);
          circle(g2, it.x + 9, it.y - 3, 4, INK);
        } else {
          g2.save();
          g2.translate(it.x, it.y);
          g2.rotate(Math.sin(this.t * 3 + it.ph) * 0.2);
          star(g2, 0, 0, it.r * 1.15, "#5b4a7a", 9, 0.72);
          circle(g2, 0, 0, it.r * 0.7, "#6b5a8a");
          circle(g2, -16, -6, 9, "#fff");
          circle(g2, 16, -6, 9, "#fff");
          circle(g2, -14, -4, 4, INK);
          circle(g2, 14, -4, 4, INK);
          g2.strokeStyle = INK;
          g2.lineWidth = 5;
          g2.lineCap = "round";
          g2.beginPath();
          g2.moveTo(-28, -22);
          g2.lineTo(-6, -14);
          g2.moveTo(28, -22);
          g2.lineTo(6, -14);
          g2.moveTo(-14, 22);
          g2.quadraticCurveTo(0, 10, 14, 22);
          g2.stroke();
          g2.restore();
        }
      });
      this.fx.draw(g2);
      this.pops.forEach((p) => {
        g2.globalAlpha = clamp(p.t / 0.4, 0, 1);
        text(g2, p.s, p.x, p.y, 64, p.c, "center", 700);
        g2.globalAlpha = 1;
      });
      this.all.forEach((p) => {
        const x = p.in.px * W, y = p.in.py * H, c = pcolor(p), s = p.g, r = 44 - s.flash * 90;
        ring(g2, x, y, r, "#fff", 12);
        ring(g2, x, y, r, c, 7);
        line(g2, x - r - 16, y, x - r + 14, y, c, 7);
        line(g2, x + r - 14, y, x + r + 16, y, c, 7);
        line(g2, x, y - r - 16, x, y - r + 14, c, 7);
        line(g2, x, y + r - 14, x, y + r + 16, c, 7);
        circle(g2, x, y, 6, "#fff");
        fillRR(g2, x - 70, y + r + 22, 140, 36, 18, "rgba(12,10,34,0.7)");
        textFit(g2, p.name, x, y + r + 41, 124, 22, CREAM, "center", 700);
      });
      scoreStrip(g2, this.all, (p) => p.g.pts, 976);
      const left = Math.max(0, TIME - this.t);
      fillRR(g2, W - 250, 150, 190, 90, 30, "rgba(12,10,34,0.72)");
      text(g2, Math.ceil(left) + " s", W - 155, 197, 56, left < 6 ? "#FF5D73" : CREAM, "center", 700);
      if (this.t < 3) {
        fillRR(g2, W / 2 - 520, 150, 1040, 80, 40, "rgba(12,10,34,0.72)");
        text(g2, "Pop balloons, plates and stars. Leave the grumps alone.", W / 2, 192, 36, CREAM, "center", 700);
      }
    }
  };
  var target_default = {
    id: "target",
    name: "Target Blast",
    blurb: "A fairground shooting gallery. Stars are worth the most, and the grumps cost you points.",
    min: 1,
    max: 8,
    kind: "party",
    onDrop: "continue",
    howto: [["stick", "Drag on your phone to move your crosshair"], ["tap", "FIRE pops whatever is under it"], ["hold", "Purple grumps take away 3 points"]],
    cover(g2, w, h, t) {
      g2.fillStyle = "#3b9ee0";
      g2.fillRect(0, 0, w, h);
      const cs = ["#FF5D73", "#FFD23F", "#2EE6A6", "#B388FF"];
      for (let i = 0; i < 4; i++) {
        const x = w * (0.18 + i * 0.21), y = h * (0.62 - (t * 0.12 + i * 0.27) % 1 * 0.5 + 0.2);
        oval(g2, x, y, h * 0.1, h * 0.12, cs[i]);
        oval(g2, x - h * 0.03, y - h * 0.04, h * 0.02, h * 0.035, "rgba(255,255,255,0.45)", -0.4);
      }
      const cx = w * 0.6 + Math.sin(t * 1.4) * w * 0.12, cy = h * 0.42 + Math.cos(t * 1.1) * h * 0.1;
      ring(g2, cx, cy, h * 0.11, "#fff", h * 0.03);
      ring(g2, cx, cy, h * 0.11, INK, h * 0.016);
      circle(g2, cx, cy, h * 0.014, "#fff");
      g2.fillStyle = "#7a4a22";
      g2.fillRect(0, h * 0.9, w, h * 0.1);
    },
    create: (api) => new Target(api)
  };

  // src/screen/games/copycat.js
  var MAXR = 9;
  var CopyCat = class {
    constructor(api) {
      this.api = api;
      this.humans = api.players;
      this.all = this.humans.concat(makeBots(this.humans.length < 2 ? 1 : 0, this.humans));
      this.all.forEach((p) => {
        p.c = { alive: true, pos: 0, done: false, rounds: 0, slip: -1, bt: 0 };
      });
      this.seq = [Math.floor(rand(4)), Math.floor(rand(4))];
      this.round = 0;
      this.lit = -1;
      this.fx = new Particles(120);
      this.next();
    }
    layout(p) {
      return p.c && !p.c.alive ? { l: "wait", o: { title: "Copy Cat", sub: "You are out. Watch the others sweat." } } : { l: "quad", o: { title: "Copy Cat", hint: "Watch the TV, then repeat the colors in order" } };
    }
    next() {
      this.round++;
      this.seq.push(Math.floor(rand(4)));
      this.state = "show";
      this.t = -0.9;
      this.step = -1;
      this.lit = -1;
      this.all.forEach((p) => {
        const c = p.c;
        c.pos = 0;
        c.done = false;
        if (p.bot) {
          c.slip = Math.random() < 1 - Math.pow(0.965, this.seq.length) ? Math.floor(rand(this.seq.length)) : -1;
          c.bt = rand(0.5, 1.1);
        }
      });
    }
    stepDur() {
      return Math.max(0.34, 0.62 - this.round * 0.03);
    }
    hit(p, i) {
      const c = p.c;
      if (this.state !== "input" || !c.alive || c.done) return;
      if (i === this.seq[c.pos]) {
        c.pos++;
        this.api.sfx.note(i);
        if (c.pos >= this.seq.length) {
          c.done = true;
          c.rounds = this.round;
          this.api.rumble(p, 80);
        }
      } else {
        c.alive = false;
        this.api.sfx.buzz();
        this.api.rumble(p, 300);
        this.api.layout(p);
      }
    }
    input(p, m) {
      if (m.t === "q") this.hit(p, m.i | 0);
    }
    update(dt) {
      this.t += dt;
      this.fx.update(dt);
      if (this.state === "show") {
        const d = this.stepDur(), s = Math.floor(this.t / d);
        if (this.t >= 0 && s !== this.step && s < this.seq.length) {
          this.step = s;
          this.api.sfx.note(this.seq[s]);
        }
        this.lit = this.t >= 0 && s < this.seq.length && this.t - s * d < d * 0.72 ? this.seq[s] : -1;
        if (this.t >= this.seq.length * d + 0.2) {
          this.state = "input";
          this.t = 0;
          this.lit = -1;
          this.limit = 3 + this.seq.length * 0.95;
        }
      } else if (this.state === "input") {
        this.all.forEach((p) => {
          const c = p.c;
          if (p.bot && c.alive && !c.done) {
            c.bt -= dt;
            if (c.bt <= 0) {
              c.bt = rand(0.35, 0.7);
              this.hit(p, c.pos === c.slip ? (this.seq[c.pos] + 1) % 4 : this.seq[c.pos]);
            }
          }
        });
        const waiting = this.all.filter((p) => p.c.alive && !p.c.done);
        if (!waiting.length || this.t > this.limit) {
          waiting.forEach((p) => {
            p.c.alive = false;
            this.api.layout(p);
          });
          this.state = "reveal";
          this.t = 0;
          const ok = this.all.filter((p) => p.c.alive);
          if (ok.length) this.api.sfx.coin();
          else this.api.sfx.lose();
        }
      } else if (this.state === "reveal" && this.t > 1.8) {
        const alive = this.all.filter((p) => p.c.alive), multi = this.all.length > 1;
        if (!alive.length || multi && alive.length === 1 || this.round >= MAXR) {
          this.state = "over";
          this.api.end(this.all.slice().sort((a, b) => b.c.alive - a.c.alive || b.c.rounds - a.c.rounds || b.c.pos - a.c.pos).map((p) => ({ p, label: p.c.rounds + (p.c.rounds === 1 ? " round" : " rounds") })), "Copy Cat results");
        } else this.next();
      }
    }
    draw(g2) {
      g2.drawImage(stageBg("cc", "#241a55", "#120f30", 760, "#2e236c", "#1a1440"), 0, 0, W, H);
      const pw = 330, ph = 210, gap = 26, x0 = W / 2 - pw - gap / 2, y0 = 180;
      for (let i = 0; i < 4; i++) {
        const x = x0 + i % 2 * (pw + gap), y = y0 + Math.floor(i / 2) * (ph + gap), on2 = this.lit === i;
        fillRR(g2, x, y + 12, pw, ph, 44, shade(QUAD[i], -0.55));
        fillRR(g2, x, y + (on2 ? 8 : 0), pw, ph, 44, on2 ? shade(QUAD[i], 0.25) : shade(QUAD[i], -0.38));
        if (on2) {
          g2.strokeStyle = "#fff";
          g2.lineWidth = 10;
          g2.beginPath();
          g2.roundRect(x + 5, y + 13, pw - 10, ph - 10, 40);
          g2.stroke();
        }
      }
      const msg = this.state === "show" ? this.t < 0 ? "Round " + this.round + ": watch closely" : "Watch closely" : this.state === "input" ? "Your turn: repeat it" : this.all.some((p) => p.c.alive) ? "Nicely done" : "Everybody slipped";
      banner(g2, msg, 98, 60, this.state === "input" ? INK : CREAM, this.state === "input" ? SUN : null);
      if (this.state === "input") {
        const k = clamp(1 - this.t / this.limit, 0, 1);
        fillRR(g2, W / 2 - 400, 660, 800, 22, 11, "rgba(255,255,255,0.14)");
        fillRR(g2, W / 2 - 400, 660, 800 * k, 22, 11, k < 0.25 ? "#FF5D73" : SUN);
      }
      const n = this.all.length, sp = Math.min(280, 1700 / n), bx = W / 2 - (n - 1) * sp / 2;
      this.all.forEach((p, i) => {
        const c = p.c, x = bx + i * sp;
        drawBean(g2, x, 930, 170, pcolor(p), p.face, { mood: !c.alive ? "ko" : c.done ? "happy" : void 0, alpha: c.alive ? 1 : 0.45, arms: c.done && c.alive ? [-2.3, -0.8] : void 0 });
        textFit(g2, p.name, x, 962, sp - 20, 28, CREAM, "center", 700);
        if (c.alive && this.state !== "show") {
          const len = this.seq.length, dw = Math.min(26, (sp - 30) / len);
          for (let k = 0; k < len; k++) circle(g2, x - (len - 1) * dw / 2 + k * dw, 1010, dw * 0.36, k < c.pos ? pcolor(p) : "rgba(255,255,255,0.18)");
        } else if (!c.alive) text(g2, "out in round " + (c.rounds + 1), x, 1010, 22, rgba(CREAM, 0.5), "center", 500);
      });
      this.fx.draw(g2);
    }
  };
  var copycat_default = {
    id: "copycat",
    name: "Copy Cat",
    blurb: "Watch the colors light up, then repeat them on your phone. The pattern grows every round.",
    min: 1,
    max: 8,
    kind: "party",
    onDrop: "continue",
    howto: [["tap", "Watch the four colors flash on the TV"], ["tap", "Repeat the same order on your phone"], ["hold", "One wrong color and you are out"]],
    cover(g2, w, h, t) {
      g2.fillStyle = "#241a55";
      g2.fillRect(0, 0, w, h);
      const on2 = Math.floor(t * 1.6) % 4, pw = w * 0.27, ph = h * 0.3;
      for (let i = 0; i < 4; i++) {
        const x = w * 0.5 - pw - w * 0.012 + i % 2 * (pw + w * 0.024), y = h * 0.1 + Math.floor(i / 2) * (ph + h * 0.04);
        fillRR(g2, x, y, pw, ph, h * 0.06, on2 === i ? shade(QUAD[i], 0.2) : shade(QUAD[i], -0.4));
      }
      drawBean(g2, w * 0.5, h * 1.02, h * 0.34, "#B388FF", 2, { lookY: -1 });
    },
    create: (api) => new CopyCat(api)
  };

  // src/screen/games/kartart.js
  var mix = (a, b, t) => {
    const x = hexRgb(a), y = hexRgb(b);
    return "rgb(" + Math.round(x[0] + (y[0] - x[0]) * t) + "," + Math.round(x[1] + (y[1] - x[1]) * t) + "," + Math.round(x[2] + (y[2] - x[2]) * t) + ")";
  };
  var THEMES = [
    {
      id: "shores",
      name: "Sunny Shores",
      hill: 1.4,
      sky: ["#1f8df0", "#a9e2ff"],
      fog: "#cdeeff",
      g: ["#f6dd9a", "#efd184"],
      r: ["#8f97a5", "#878f9d"],
      rm: ["#ffffff", "#ff5d73"],
      ln: "#ffffff",
      scen: ["palm", "palm", "palm", "umbrella", "hut", "rock"],
      rows: [[0, 50, 0, 0, 0], [30, 50, 30, 2, 0], [30, 30, 30, 0, 20], [35, 60, 35, -3, 0], [30, 30, 30, 0, -20], [30, 40, 30, 4, 10], [20, 60, 20, 0, 0], [30, 45, 30, -4, -10], [25, 30, 25, 3, 0], [25, 30, 25, -3, 0], [30, 60, 30, 0, 25], [35, 70, 35, 5, 0], [30, 40, 30, 0, -25], [30, 50, 30, -2, 0], [0, 60, 0, 0, 0]]
    },
    {
      id: "peaks",
      name: "Pine Peaks",
      hill: 0.55,
      sky: ["#3b2a6b", "#ffb37a"],
      fog: "#f3c49c",
      g: ["#4f9e55", "#479250"],
      r: ["#746f80", "#6c6778"],
      rm: ["#fff7e6", "#3b6fd9"],
      ln: "#fff7e6",
      scen: ["pine", "pine", "pine", "pine", "cabin", "boulder"],
      rows: [[0, 45, 0, 0, 0], [25, 40, 25, 0, 45], [30, 60, 30, -3, 0], [30, 50, 30, 4, 20], [25, 30, 25, 0, -35], [30, 40, 30, -5, 0], [20, 30, 20, 0, 40], [30, 60, 30, 3, -30], [25, 25, 25, -4, 25], [25, 25, 25, 4, -25], [30, 50, 30, 0, -60], [35, 60, 35, -6, 10], [25, 40, 25, 2, 30], [30, 40, 30, 0, -20], [0, 50, 0, 0, 0]]
    },
    {
      id: "neon",
      name: "Neon Night",
      hill: 1.8,
      sky: ["#070718", "#2c1b63"],
      fog: "#241a55",
      g: ["#17173d", "#131336"],
      r: ["#2e2e4a", "#282843"],
      rm: ["#ff5dd0", "#45f0ff"],
      ln: "#ffd23f",
      scen: ["tower", "tower", "lamp", "lamp", "neon", "tower"],
      rows: [[0, 50, 0, 0, 0], [20, 40, 20, 6, 0], [20, 20, 20, 0, 0], [20, 40, 20, -6, 0], [25, 50, 25, 0, 15], [20, 30, 20, 5, 0], [20, 30, 20, -5, 0], [20, 30, 20, 5, 0], [30, 60, 30, 0, -15], [30, 80, 30, -4, 0], [20, 40, 20, 6, 10], [25, 40, 25, 0, -10], [30, 50, 30, 3, 0], [20, 30, 20, -6, 0], [0, 60, 0, 0, 0]]
    }
  ];
  var leaf = (c, x, y, a, len, col) => {
    const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len + len * 0.38, mx = x + Math.cos(a) * len * 0.55, my = y + Math.sin(a) * len * 0.55 - len * 0.2;
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(mx, my, ex, ey);
    c.quadraticCurveTo(mx + 8, my + len * 0.3, x, y);
    c.fill();
  };
  var shadow = (c, w, h, k) => oval(c, w / 2, h - 8, w * (k || 0.3), 8, "rgba(0,0,0,0.22)");
  var ART = {
    palm: [1150, 300, 460, (c, w, h) => {
      shadow(c, w, h, 0.2);
      c.strokeStyle = "#a56c3c";
      c.lineWidth = 26;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(150, 452);
      c.quadraticCurveTo(118, 300, 168, 150);
      c.stroke();
      c.strokeStyle = "#8a5730";
      c.lineWidth = 5;
      for (let i = 0; i < 7; i++) {
        const y = 430 - i * 40, x = 148 - Math.sin(i / 7 * 3) * 18 + i * 1.5;
        c.beginPath();
        c.moveTo(x - 12, y);
        c.lineTo(x + 12, y - 6);
        c.stroke();
      }
      [[-2.9, 130], [-2.3, 150], [-1.7, 140], [-1.2, 150], [-0.6, 140], [-0.1, 125]].forEach((f, i) => leaf(c, 168, 150, f[0], f[1], i % 2 ? "#25a862" : "#30c173"));
      circle(c, 160, 160, 13, "#7a4a25");
      circle(c, 180, 164, 12, "#8a5730");
    }],
    umbrella: [900, 300, 300, (c, w, h) => {
      shadow(c, w, h, 0.34);
      fillRR(c, 40, 262, 150, 26, 8, "#45c4f9");
      fillRR(c, 40, 262, 150, 9, 6, "#ffffff");
      line(c, 150, 60, 150, 288, "#e9e3d2", 9);
      for (let i = 0; i < 6; i++) {
        c.fillStyle = i % 2 ? CREAM : "#ff5d73";
        c.beginPath();
        c.moveTo(150, 34);
        c.arc(150, 150, 122, -Math.PI + i * Math.PI / 6, -Math.PI + (i + 1) * Math.PI / 6);
        c.closePath();
        c.fill();
      }
      c.fillStyle = "rgba(0,0,0,0.12)";
      c.beginPath();
      c.ellipse(150, 150, 122, 20, 0, 0, Math.PI);
      c.fill();
      circle(c, 150, 30, 9, SUN);
    }],
    hut: [1050, 320, 300, (c, w, h) => {
      shadow(c, w, h, 0.38);
      for (let i = 0; i < 8; i++) {
        c.fillStyle = i % 2 ? CREAM : "#2ec4b6";
        c.fillRect(50 + i * 27.5, 120, 28, 172);
      }
      poly(c, [26, 128, 160, 30, 294, 128], "#ff5d73");
      poly(c, [26, 128, 294, 128, 284, 144, 36, 144], "#d94a60");
      fillRR(c, 132, 190, 56, 102, 10, "#17153B");
      circle(c, 160, 96, 17, CREAM);
    }],
    rock: [760, 300, 200, (c, w, h) => {
      shadow(c, w, h, 0.4);
      poly(c, [20, 190, 60, 80, 150, 30, 240, 70, 285, 190], "#8c93a1");
      poly(c, [60, 80, 150, 30, 170, 110, 96, 126], "#aeb4c0");
      poly(c, [170, 110, 240, 70, 285, 190, 190, 190], "#767d8c");
    }],
    boulder: [820, 300, 200, (c, w, h) => {
      shadow(c, w, h, 0.4);
      poly(c, [16, 190, 50, 90, 140, 36, 236, 66, 288, 190], "#8a7f8f");
      poly(c, [50, 90, 140, 36, 164, 112, 90, 128], "#b3a8b5");
      poly(c, [164, 112, 236, 66, 288, 190, 186, 190], "#6f6577");
      poly(c, [100, 44, 140, 36, 170, 52, 128, 60], "#ffffff");
    }],
    pine: [1e3, 280, 460, (c, w, h) => {
      shadow(c, w, h, 0.24);
      fillRR(c, 126, 380, 28, 76, 6, "#7a4a25");
      [[40, 400, 250], [58, 300, 160], [78, 200, 70], [100, 110, 10]].forEach((t) => {
        poly(c, [t[0], t[1], 140, t[2], 280 - t[0], t[1]], "#1b6e45");
        poly(c, [t[0], t[1], 140, t[2], 140, t[1]], "#27905b");
      });
    }],
    cabin: [1300, 360, 300, (c, w, h) => {
      shadow(c, w, h, 0.4);
      for (let i = 0; i < 6; i++) fillRR(c, 50, 138 + i * 26, 260, 25, 10, i % 2 ? "#8a5730" : "#9c6638");
      poly(c, [22, 150, 180, 40, 338, 150], "#3d2c5e");
      poly(c, [22, 150, 180, 40, 180, 66, 50, 158], "#fff7e6");
      fillRR(c, 250, 50, 34, 70, 4, "#6f6577");
      fillRR(c, 80, 184, 66, 56, 6, "#ffd23f");
      line(c, 113, 184, 113, 240, "#8a5730", 5);
      line(c, 80, 212, 146, 212, "#8a5730", 5);
      fillRR(c, 200, 180, 60, 114, 8, "#4a2f1a");
    }],
    tower: [1500, 260, 520, (c, w, h, rnd) => {
      const col = ["#191646", "#1d1050", "#131a4a"][Math.floor(rnd() * 3)], acc = ["#ff5dd0", "#45f0ff", "#ffd23f"][Math.floor(rnd() * 3)];
      c.fillStyle = col;
      c.fillRect(20, 40, 220, 480);
      c.fillStyle = acc;
      c.fillRect(20, 40, 220, 8);
      c.fillRect(20, 40, 6, 480);
      line(c, 130, 40, 130, 8, "#44407a", 5);
      circle(c, 130, 8, 6, "#ff5d73");
      for (let y = 70; y < 500; y += 34) for (let x = 44; x < 220; x += 40) {
        const r = rnd();
        if (r < 0.62) {
          c.fillStyle = r < 0.1 ? "#45f0ff" : r < 0.2 ? "#ff8fd8" : "#ffd88a";
          c.fillRect(x, y, 22, 18);
        } else {
          c.fillStyle = "rgba(255,255,255,0.05)";
          c.fillRect(x, y, 22, 18);
        }
      }
    }],
    lamp: [560, 200, 460, (c) => {
      const gr = c.createRadialGradient(150, 60, 4, 150, 60, 56);
      gr.addColorStop(0, "rgba(255,230,150,0.95)");
      gr.addColorStop(1, "rgba(255,230,150,0)");
      c.fillStyle = gr;
      c.fillRect(90, 0, 120, 120);
      line(c, 60, 455, 60, 60, "#5b5790", 12);
      line(c, 60, 62, 150, 52, "#5b5790", 10);
      fillRR(c, 126, 46, 50, 18, 8, "#fff3c4");
      fillRR(c, 44, 430, 32, 26, 6, "#44407a");
    }],
    neon: [1050, 320, 300, (c, w, h, rnd) => {
      const a = rnd() < 0.5 ? "#ff5dd0" : "#45f0ff", b = a === "#ff5dd0" ? "#45f0ff" : "#ffd23f";
      line(c, 90, 296, 90, 150, "#44407a", 12);
      line(c, 230, 296, 230, 150, "#44407a", 12);
      fillRR(c, 20, 20, 280, 150, 26, "#110d30");
      c.strokeStyle = a;
      c.lineWidth = 9;
      c.beginPath();
      c.roundRect(34, 34, 252, 122, 18);
      c.stroke();
      star(c, 100, 95, 40, b);
      c.strokeStyle = a;
      c.lineWidth = 12;
      c.lineCap = "round";
      c.lineJoin = "round";
      c.beginPath();
      c.moveTo(170, 66);
      c.lineTo(206, 95);
      c.lineTo(170, 124);
      c.moveTo(214, 66);
      c.lineTo(250, 95);
      c.lineTo(214, 124);
      c.stroke();
    }]
  };
  function scenery(name, variant) {
    const a = ART[name];
    return { img: sprite("tc-s-" + name + (variant || 0), a[1], a[2], (c, w, h) => a[3](c, w, h, mulberry(77 + (variant || 0) * 131))), w: a[0] };
  }
  function chevron(dir, th) {
    return { w: 900, img: sprite("tc-chev" + dir + th.id, 300, 220, (c) => {
      line(c, 60, 216, 60, 120, "#55516f", 12);
      line(c, 240, 216, 240, 120, "#55516f", 12);
      fillRR(c, 10, 14, 280, 130, 18, th.id === "neon" ? "#110d30" : "#17153B");
      fillRR(c, 20, 24, 260, 110, 12, SUN);
      c.strokeStyle = "#17153B";
      c.lineWidth = 22;
      c.lineJoin = "miter";
      for (let i = 0; i < 3; i++) {
        const x = 150 + (i - 1) * 78 * dir;
        c.beginPath();
        c.moveTo(x - 20 * dir, 40);
        c.lineTo(x + 18 * dir, 79);
        c.lineTo(x - 20 * dir, 118);
        c.stroke();
      }
    }) };
  }
  function arch(th) {
    return { w: 5400, img: sprite("tc-arch" + th.id, 1080, 420, (c, w, h) => {
      const p = th.id === "neon" ? "#ff5dd0" : th.id === "peaks" ? "#3b6fd9" : "#ff5d73";
      [0, w - 70].forEach((x) => {
        for (let i = 0; i < 9; i++) {
          c.fillStyle = i % 2 ? CREAM : p;
          c.fillRect(x, 80 + i * 38, 70, 38);
        }
        fillRR(c, x - 8, h - 20, 86, 20, 6, "#17153B");
      });
      fillRR(c, 0, 20, w, 150, 26, "#17153B");
      for (let i = 0; i < 36; i++) {
        c.fillStyle = i % 2 ? CREAM : "#17153B";
        c.fillRect(30 + i * 28.4, 34, 28.4, 22);
        c.fillStyle = i % 2 ? "#17153B" : CREAM;
        c.fillRect(30 + i * 28.4, 134, 28.4, 22);
      }
      font(c, 74, 700);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillStyle = SUN;
      c.fillText("TURBO CIRCUIT", w / 2, 98);
    }) };
  }
  function barrier(th, alt) {
    return { w: 560, img: sprite("tc-bar" + th.id + alt, 160, 84, (c, w, h) => {
      const a = th.rm[alt ? 1 : 0], b = th.rm[alt ? 0 : 1];
      fillRR(c, 4, h - 14, w - 8, 12, 6, "rgba(0,0,0,0.25)");
      fillRR(c, 6, 10, w - 12, h - 18, 16, a);
      fillRR(c, 6, 10, w - 12, 22, 12, "rgba(255,255,255,0.35)");
      fillRR(c, 6, h - 34, w - 12, 26, 12, "rgba(0,0,0,0.16)");
      fillRR(c, w / 2 - 22, 30, 44, 22, 8, b);
    }) };
  }
  function stand(th, n) {
    return { w: 3e3, img: sprite("tc-stand" + th.id + n % 2, 600, 330, (c, w, h) => {
      const rnd = mulberry(900 + n), cols = ["#ff5d73", "#ffd23f", "#45c4ff", "#7be495", "#c08bff", "#ff9f1c", "#fdf8ee"], p = th.rm[1];
      fillRR(c, 10, 60, w - 20, h - 60, 18, "#2a2850");
      for (let r = 0; r < 5; r++) {
        fillRR(c, 24, 96 + r * 44, w - 48, 36, 8, r % 2 ? "#3b3970" : "#34325f");
        for (let i = 0; i < 26; i++) {
          const x = 40 + i * 20.4 + rnd() * 6, y = 106 + r * 44 + rnd() * 5;
          fillRR(c, x - 8, y + 5, 16, 17, 6, cols[Math.floor(rnd() * cols.length)]);
          circle(c, x, y, 8, cols[Math.floor(rnd() * cols.length)]);
        }
      }
      for (let i = 0; i < 12; i++) {
        c.fillStyle = i % 2 ? CREAM : p;
        c.fillRect(i * 50, 20, 50, 46);
      }
      fillRR(c, 0, 14, w, 12, 6, "#17153B");
      fillRR(c, 0, 60, w, 12, 6, "#17153B");
    }) };
  }
  var ADS = [["BEAN FUEL", "#ff5d73"], ["HOMEBASE GP", "#3b6fd9"], ["TURBO FIZZ", "#19b38a"], ["GO BEANS GO", "#8a5cf6"]];
  function billboard(th, n) {
    const ad = ADS[n % ADS.length];
    return { w: 1700, img: sprite("tc-ad" + n % ADS.length, 340, 240, (c, w, h) => {
      line(c, 70, h, 70, 130, "#55516f", 14);
      line(c, w - 70, h, w - 70, 130, "#55516f", 14);
      fillRR(c, 6, 6, w - 12, 150, 20, "#17153B");
      fillRR(c, 16, 16, w - 32, 130, 14, ad[1]);
      fillRR(c, 16, 16, w - 32, 40, 14, "rgba(255,255,255,0.18)");
      font(c, 44, 700);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillStyle = "#ffffff";
      c.fillText(ad[0], w / 2, 84, w - 60);
    }) };
  }
  var skyImg = (th) => sprite("tc-sky" + th.id, 8, 256, (c, w, h) => {
    c.fillStyle = vgrad(c, 0, h, th.id === "peaks" ? [0, th.sky[0], 0.55, "#c8587a", 1, th.sky[1]] : [0, th.sky[0], 1, th.sky[1]]);
    c.fillRect(0, 0, w, h);
  });
  var bgImg = (th) => sprite("tc-bg" + th.id, 1024, 200, (c, w, h) => {
    const wave = (base, amps, col, ph) => {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(0, h);
      for (let x = 0; x <= w; x += 8) {
        let y = base;
        amps.forEach((a, i) => {
          y -= a[0] * (0.5 + 0.5 * Math.sin(x / w * TAU * a[1] + ph + i * 1.7));
        });
        c.lineTo(x, y);
      }
      c.lineTo(w, h);
      c.fill();
    };
    const rnd = mulberry(th.id.length * 97 + 5);
    if (th.id === "shores") {
      circle(c, 760, 62, 46, "rgba(255,255,255,0.35)");
      circle(c, 760, 62, 30, "#fff6c9");
      [[120, 50, 60], [420, 80, 80], [600, 36, 50], [930, 70, 64]].forEach((k) => {
        oval(c, k[0], k[1], k[2], 15, "rgba(255,255,255,0.9)");
        oval(c, k[0] - k[2] * 0.4, k[1] + 5, k[2] * 0.6, 12, "rgba(255,255,255,0.9)");
        oval(c, k[0] + k[2] * 0.3, k[1] - 9, k[2] * 0.5, 12, "rgba(255,255,255,0.9)");
      });
      wave(176, [[52, 2], [24, 5]], "#3fae7a", 0.6);
      wave(182, [[26, 3], [12, 7]], "#2f9a68", 2.2);
      c.fillStyle = vgrad(c, 168, h, [0, "#5fc9ff", 1, "#1e86e0"]);
      c.fillRect(0, 170, w, 30);
      for (let i = 0; i < 26; i++) {
        c.fillStyle = "rgba(255,255,255,0.5)";
        c.fillRect(rnd() * w, 174 + rnd() * 22, 14 + rnd() * 26, 2);
      }
      [[230, 172], [690, 174]].forEach((b) => {
        poly(c, [b[0], b[1] - 30, b[0] + 16, b[1] - 4, b[0], b[1] - 4], "#fff");
        line(c, b[0], b[1] - 32, b[0], b[1], "#fff", 2);
        poly(c, [b[0] - 14, b[1], b[0] + 18, b[1], b[0] + 12, b[1] + 6, b[0] - 9, b[1] + 6], "#ff5d73");
      });
    } else if (th.id === "peaks") {
      circle(c, 300, 150, 70, "rgba(255,220,150,0.35)");
      circle(c, 300, 150, 44, "#ffe0a0");
      wave(200, [[150, 3], [50, 7], [20, 13]], "#7a4f8f", 0.3);
      c.save();
      c.globalCompositeOperation = "source-atop";
      c.restore();
      wave(200, [[96, 4], [40, 9]], "#4e346d", 1.9);
      wave(200, [[40, 6], [18, 14]], "#2a2146", 3.1);
      for (let x = 6; x < w; x += 22) {
        const y = 176 + Math.sin(x * 0.05) * 8, t = 20 + rnd() * 16;
        poly(c, [x - 9, y + 20, x, y - t, x + 9, y + 20], "#1a1630");
      }
    } else {
      for (let i = 0; i < 90; i++) {
        c.fillStyle = "rgba(255,255,255," + (0.3 + rnd() * 0.6) + ")";
        c.fillRect(rnd() * w, rnd() * 110, 2, 2);
      }
      circle(c, 830, 54, 40, "rgba(255,255,255,0.12)");
      circle(c, 830, 54, 26, "#f4f0ff");
      circle(c, 840, 46, 5, "#d9d2f0");
      circle(c, 822, 62, 4, "#d9d2f0");
      let x = 0;
      while (x < w) {
        const bw2 = Math.min(w - x, 30 + Math.floor(rnd() * 50)), bh2 = 40 + rnd() * 120;
        c.fillStyle = "#120f33";
        c.fillRect(x, h - bh2, bw2 - 2, bh2);
        for (let yy = h - bh2 + 8; yy < h - 6; yy += 12) for (let xx = x + 5; xx < x + bw2 - 9; xx += 10) if (rnd() < 0.45) {
          c.fillStyle = rnd() < 0.15 ? "#45f0ff" : rnd() < 0.2 ? "#ff8fd8" : "#ffd88a";
          c.fillRect(xx, yy, 5, 6);
        }
        x += bw2;
      }
    }
  });
  var KART_W = 320;
  var KART_H = 320;
  function kartImg(color, frame2) {
    return sprite("tc-k2" + color + "_" + frame2, KART_W, KART_H, (c, w, h) => {
      const col = COLORS[color], dk = shade(col, -0.32), gy = h * 0.92, f = frame2;
      oval(c, w / 2, gy + 2, w * 0.45, h * 0.06, "rgba(0,0,0,0.3)");
      [-1, 1].forEach((sd) => fillRR(c, w / 2 + sd * 112 - 17 + f * 12, gy - 150, 34, 64, 12, "#2c2950"));
      [-1, 1].forEach((sd) => {
        const x = w / 2 + sd * 122;
        fillRR(c, x - 34, gy - 118, 68, 116, 24, "#1b1933");
        for (let i = 0; i < 5; i++) fillRR(c, x - 27, gy - 96 + i * 19, 54, 7, 3, "#35325e");
        fillRR(c, x - 34, gy - 118, 68, 18, 9, "#2a2749");
      });
      c.save();
      c.translate(w / 2 + f * 8, gy);
      c.rotate(f * 0.06);
      fillRR(c, -104, -70, 208, 38, 16, "#3a3760");
      fillRR(c, -92, -150, 184, 104, 30, "#d9cfb8");
      fillRR(c, -88, -156, 176, 100, 30, CREAM);
      fillRR(c, -20, -156, 40, 100, 0, col);
      fillRR(c, -88, -84, 176, 28, 12, "rgba(60,40,90,0.14)");
      [-1, 1].forEach((sd) => {
        circle(c, sd * 56, -52, 19, "#c9c6de");
        circle(c, sd * 56, -52, 14, "#15132b");
        circle(c, sd * 56, -52, 7, "#5b5790");
      });
      fillRR(c, -24, -124, 48, 36, 9, "#ffffff");
      circle(c, 0, -106, 10, col);
      fillRR(c, -62, -200, 124, 70, 22, "#2c2950");
      line(c, -40, -196, -78, -168, dk, 18);
      line(c, 40, -196, 78, -168, dk, 18);
      circle(c, -80, -166, 12, CREAM);
      circle(c, 80, -166, 12, CREAM);
      fillRR(c, -46, -236, 92, 96, 38, col);
      fillRR(c, -46, -168, 92, 28, 14, dk);
      circle(c, 0, -246, 42, "#fdf8ee");
      fillRR(c, -9, -288, 18, 62, 8, col);
      fillRR(c, -38, -226, 76, 14, 7, dk);
      oval(c, -19, -264, 8, 13, "rgba(255,255,255,0.7)", -0.5);
      c.restore();
    });
  }
  var ITEMS = { boost: "Turbo Fizz", shield: "Bubble", goo: "Goo", ball: "Bouncer", cloud: "Rain Cloud", coin: "Coin Bag", triple: "Triple Fizz", rush: "Rocket Rush", storm: "Zap" };
  var boxImg = () => sprite("tc-box", 160, 160, (c) => {
    const gr = c.createLinearGradient(20, 20, 140, 140);
    gr.addColorStop(0, "#45f0ff");
    gr.addColorStop(0.5, "#b388ff");
    gr.addColorStop(1, "#ff8fd8");
    c.fillStyle = gr;
    c.beginPath();
    c.roundRect(18, 18, 124, 124, 30);
    c.fill();
    c.strokeStyle = "#ffffff";
    c.lineWidth = 8;
    c.beginPath();
    c.roundRect(18, 18, 124, 124, 30);
    c.stroke();
    oval(c, 56, 48, 24, 10, "rgba(255,255,255,0.55)", -0.5);
    font(c, 96, 700);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = "#ffffff";
    c.fillText("?", 80, 86);
  });
  var gooImg = () => sprite("tc-goo", 240, 110, (c) => {
    oval(c, 120, 62, 112, 42, "#2aa84f");
    oval(c, 120, 56, 100, 34, "#49d671");
    oval(c, 60, 78, 30, 14, "#49d671");
    oval(c, 190, 76, 26, 13, "#49d671");
    oval(c, 90, 46, 20, 8, "rgba(255,255,255,0.5)", -0.3);
    circle(c, 150, 50, 9, "#8af0a6");
    circle(c, 176, 62, 5, "#8af0a6");
  });
  var ballImg = () => sprite("tc-ball", 140, 140, (c) => {
    circle(c, 70, 70, 62, "#ff9f1c");
    c.save();
    c.beginPath();
    c.arc(70, 70, 62, 0, TAU);
    c.clip();
    c.fillStyle = CREAM;
    c.fillRect(0, 54, 140, 30);
    c.fillStyle = "#ff5d73";
    c.fillRect(0, 84, 140, 60);
    c.restore();
    oval(c, 48, 42, 18, 10, "rgba(255,255,255,0.6)", -0.6);
    ring(c, 70, 70, 62, "#17153B", 5);
  });
  function itemIcon(g2, id, x, y, r) {
    if (id === "boost") {
      poly(g2, [x - r * 0.2, y - r * 0.9, x + r * 0.55, y - r * 0.9, x + r * 0.1, y - r * 0.12, x + r * 0.6, y - r * 0.12, x - r * 0.35, y + r * 0.95, x - r * 0.05, y + r * 0.12, x - r * 0.6, y + r * 0.12], SUN);
    } else if (id === "shield") {
      circle(g2, x, y, r * 0.82, "rgba(120,220,255,0.45)");
      ring(g2, x, y, r * 0.82, "#e9fbff", r * 0.12);
      oval(g2, x - r * 0.32, y - r * 0.36, r * 0.22, r * 0.12, "rgba(255,255,255,0.8)", -0.6);
    } else if (id === "goo") g2.drawImage(gooImg(), x - r, y - r * 0.46, r * 2, r * 0.92);
    else if (id === "ball") g2.drawImage(ballImg(), x - r * 0.85, y - r * 0.85, r * 1.7, r * 1.7);
    else if (id === "cloud") cloudShape(g2, x, y - r * 0.1, r * 0.9, true);
    else if (id === "coin") {
      circle(g2, x - r * 0.3, y + r * 0.22, r * 0.48, "#e0a419");
      circle(g2, x + r * 0.3, y + r * 0.22, r * 0.48, "#e0a419");
      circle(g2, x, y - r * 0.25, r * 0.55, "#ffc93c");
      circle(g2, x, y - r * 0.25, r * 0.34, "#ffe28a");
    } else if (id === "triple") [-0.6, 0, 0.6].forEach((o) => {
      const s = r * 0.55, cx = x + o * r;
      poly(g2, [cx - s * 0.2, y - s * 0.9, cx + s * 0.55, y - s * 0.9, cx + s * 0.1, y - s * 0.12, cx + s * 0.6, y - s * 0.12, cx - s * 0.35, y + s * 0.95, cx - s * 0.05, y + s * 0.12, cx - s * 0.6, y + s * 0.12], SUN);
    });
    else if (id === "rush") {
      poly(g2, [x, y - r, x + r * 0.4, y - r * 0.25, x + r * 0.4, y + r * 0.45, x - r * 0.4, y + r * 0.45, x - r * 0.4, y - r * 0.25], "#ff5d73");
      circle(g2, x, y - r * 0.18, r * 0.18, CREAM);
      poly(g2, [x - r * 0.32, y + r * 0.45, x + r * 0.32, y + r * 0.45, x, y + r], SUN);
    } else if (id === "storm") poly(g2, [x + r * 0.1, y - r, x + r * 0.55, y - r, x + r * 0.12, y - r * 0.1, x + r * 0.5, y - r * 0.1, x - r * 0.38, y + r, x - r * 0.05, y + r * 0.1, x - r * 0.42, y + r * 0.1], "#c08bff");
  }
  function cloudShape(g2, x, y, r, rain) {
    if (rain) for (let i = 0; i < 3; i++) line(g2, x - r * 0.5 + i * r * 0.5, y + r * 0.45, x - r * 0.62 + i * r * 0.5, y + r * 0.9, "#45c4f9", Math.max(2, r * 0.12));
    circle(g2, x - r * 0.45, y + r * 0.1, r * 0.42, "#7d86a3");
    circle(g2, x + r * 0.45, y + r * 0.1, r * 0.42, "#7d86a3");
    circle(g2, x, y - r * 0.15, r * 0.56, "#959db8");
    fillRR(g2, x - r * 0.75, y + r * 0.02, r * 1.5, r * 0.5, r * 0.25, "#7d86a3");
  }

  // src/screen/games/kart.js
  var SEG = 200;
  var ROAD = 2e3;
  var CAM_H = 800;
  var CAM_D = 0.9;
  var PZ = 1300;
  var MAXV = 9e3;
  var KW = 570;
  var LAPS = 3;
  var MAXN = 170;
  var FOG = 16;
  var EX = new Float32Array(MAXN + 2);
  var EYW = new Float32Array(MAXN + 2);
  var SX = new Float32Array(MAXN + 2);
  var SY = new Float32Array(MAXN + 2);
  var SW = new Float32Array(MAXN + 2);
  var ES = new Float32Array(MAXN + 2);
  var BUCK = [];
  for (let i = 0; i <= MAXN + 1; i++) BUCK.push([]);
  var dark = (hex, k) => "#" + [1, 3, 5].map((i) => ("0" + Math.round(parseInt(hex.substr(i, 2), 16) * k).toString(16)).slice(-2)).join("");
  var eio = (a, b, t) => a + (b - a) * (0.5 - Math.cos(t * Math.PI) / 2);
  var quad = (g2, x1, w1, y1, x2, w2, y2, color) => {
    g2.fillStyle = color;
    g2.beginPath();
    g2.moveTo(x1 - w1, y1);
    g2.lineTo(x1 + w1, y1);
    g2.lineTo(x2 + w2, y2);
    g2.lineTo(x2 - w2, y2);
    g2.fill();
  };
  function buildTrack(th) {
    const segs = [];
    let y = 0;
    const push = (c, ny) => {
      segs.push({ i: segs.length, c, y, sp: null, box: null });
      y = ny;
    };
    th.rows.forEach((r) => {
      const en = r[0], ho = r[1], le = r[2], c = r[3], tot = en + ho + le, y0 = y, y1 = y0 + r[4] * SEG * (th.hill || 1);
      let k = 0;
      for (let n = 0; n < en; n++) push(c * (n / en) * (n / en), eio(y0, y1, ++k / tot));
      for (let n = 0; n < ho; n++) push(c, eio(y0, y1, ++k / tot));
      for (let n = 0; n < le; n++) push(eio(c, 0, n / le), eio(y0, y1, ++k / tot));
    });
    const N = segs.length, rnd = mulberry(th.id.length * 1e3 + 17);
    const add = (i, s, off) => {
      const sg = segs[(i % N + N) % N];
      (sg.sp || (sg.sp = [])).push({ img: s.img, w: s.w, off });
    };
    for (let i = 10; i < N; i += 2) if (rnd() < 0.72) {
      const side = rnd() < 0.5 ? -1 : 1, s = scenery(th.scen[Math.floor(rnd() * th.scen.length)], Math.floor(rnd() * 3));
      add(i, s, side * (1.28 + s.w / ROAD / 2 + rnd() * rnd() * 2.8));
    }
    for (let i = 0; i < N; i += 9) {
      const c = segs[i].c;
      if (Math.abs(c) >= 3.4) add(i, chevron(sign(c), th), -sign(c) * 1.52);
    }
    add(3, arch(th), 0);
    for (let i = 0; i < N; i += 2) {
      const c = segs[i].c;
      if (Math.abs(c) >= 2.4) add(i, barrier(th, i >> 1 & 1), -sign(c) * 1.27);
    }
    [8, 20, 32].forEach((i, q2) => {
      add(i, stand(th, q2), -2.75);
      add(i + 6, stand(th, q2 + 1), 2.75);
    });
    for (let i = 60, q2 = 0; i < N - 30; i += 64, q2++) add(i, billboard(th, q2), (q2 % 2 ? 1 : -1) * 2.05);
    [0.07, 0.3, 0.5, 0.74, 0.93].forEach((f, q2) => {
      let i = Math.floor(N * f);
      for (let m = 0; m < 60 && Math.abs(segs[i % N].c) > 0.5; m++) i++;
      for (let m = 0; m < 6; m++) segs[(i + m) % N].pad = [-0.45, 0.45, 0, 0.45, -0.45][q2];
    });
    [0.14, 0.38, 0.62, 0.86].forEach((f) => {
      segs[Math.floor(N * f)].box = [-0.66, -0.22, 0.22, 0.66].map((off) => ({ off, t: 0 }));
    });
    return segs;
  }
  var can3d = () => {
    try {
      if (/[?&]kart=2d/.test(location.search) || /Web0S|webOS|SmartTV|SMART-TV|Tizen|NetCast/i.test(navigator.userAgent)) return false;
      return !!document.createElement("canvas").getContext("webgl2");
    } catch (e) {
      return false;
    }
  };
  if (typeof document !== "undefined" && can3d()) {
    const s3 = document.createElement("script");
    s3.src = "kart3d.js?b=mxh8iys8";
    s3.async = true;
    document.head.appendChild(s3);
  }
  var HBX = { W, H, text, textFit, outlineText, fillRR, circle, ring, beanBadge, makeBots, pcolor, makeEngine, itemIcon, ITEMS };
  if (typeof window !== "undefined") window.HB_KX = HBX;
  var Race = class {
    constructor(api) {
      this.api = api;
      this.humans = api.players.slice(0, 4);
      const o = api.opt || {}, th = this.th = THEMES[o.track | 0] || THEMES[0];
      this.cpu = [0.93, 1, 1.06][o.cpu == null ? 1 : o.cpu];
      this.segs = buildTrack(th);
      this.N = this.segs.length;
      this.L = this.N * SEG;
      this.boxes = this.segs.filter((s) => s.box);
      const tab = (pair) => pair.map((c) => {
        const a = [];
        for (let f = 0; f < FOG; f++) a.push(mix(c, th.fog, Math.pow(f / (FOG - 1), 1.4) * 0.8));
        return a;
      });
      this.G = tab(th.g);
      this.R = tab(th.r);
      this.RM = tab(th.rm);
      this.LN = tab([th.ln])[0];
      this.V = tab(th.g.map((c) => dark(c, 0.87)));
      const bots = makeBots(8 - this.humans.length, this.humans), order = [];
      let hi = 0, bi = 0;
      for (let s = 0; s < 8; s++) order.push((s % 2 === 1 || bi >= bots.length) && hi < this.humans.length ? this.humans[hi++] : bots[bi++]);
      this.karts = order.map((p, s) => ({ p, bot: !!p.bot, x: s % 2 ? 0.42 : -0.42, z: -(s + 1) * 330 - 300, v: 0, vis: 0, drift: 0, charge: 0, boostT: 0, spinT: 0, shieldT: 0, cloudT: 0, item: null, roul: 0, next: null, useT: rand(1, 4), fin: 0, place: s + 1, skill: 0.9 + (7 - s) * 0.014, lane: rand(-0.6, 0.6), laneT: 0, bg: 0, msg: "", msgT: 0 }));
      const n = this.humans.length, vw = n > 2 ? W / 2 : W, vh = n > 1 ? H / 2 : H;
      this.views = this.humans.map((p, i) => ({ x: n > 2 ? i % 2 * vw : 0, y: n > 2 ? Math.floor(i / 2) * vh : i * vh, w: vw, h: vh, k: this.kartOf(p), dist: n === 1 ? 150 : n === 2 ? 118 : 94 }));
      const mp = [], cum = [];
      let ca = 0, px2 = 0, py2 = 0;
      this.segs.forEach((sg) => {
        ca += sg.c;
        cum.push(ca);
      });
      for (let i = 0; i < this.N; i += 3) {
        const an = TAU * i / this.N + (cum[i] - ca * i / this.N) / SEG;
        px2 += Math.cos(an);
        py2 += Math.sin(an);
        mp.push([px2, py2]);
      }
      let bx0 = 1e9, bx1 = -1e9, by0 = 1e9, by1 = -1e9;
      mp.forEach((q2, i) => {
        q2[0] -= px2 * (i + 1) / mp.length;
        q2[1] -= py2 * (i + 1) / mp.length;
        bx0 = Math.min(bx0, q2[0]);
        bx1 = Math.max(bx1, q2[0]);
        by0 = Math.min(by0, q2[1]);
        by1 = Math.max(by1, q2[1]);
      });
      const msc = 1 / Math.max(bx1 - bx0, by1 - by0);
      mp.forEach((q2) => {
        q2[0] = (q2[0] - (bx0 + bx1) / 2) * msc;
        q2[1] = (q2[1] - (by0 + by1) / 2) * msc;
      });
      this.mini = mp;
      this.goo = [];
      this.balls = [];
      this.t = 0;
      this.go = false;
      this.firstFin = 0;
      this.lastFin = 0;
      this.ended = false;
      this.rank = this.karts.slice();
      this.engine = makeEngine();
      this.ds = 1;
      this.fN = 0;
      this.fT = 0;
    }
    kartOf(p) {
      for (let i = 0; i < this.karts.length; i++) if (this.karts[i].p === p) return this.karts[i];
      return null;
    }
    wrap(z) {
      const L = this.L;
      return (z % L + L) % L;
    }
    seg(z) {
      return this.segs[Math.floor(this.wrap(z) / SEG) % this.N];
    }
    yAt(z) {
      const zm = this.wrap(z), i = Math.floor(zm / SEG) % this.N, a = this.segs[i].y, b = this.segs[(i + 1) % this.N].y;
      return a + (b - a) * (zm % SEG / SEG);
    }
    diff(a, b) {
      const L = this.L;
      let d = (a - b) % L;
      if (d > L / 2) d -= L;
      else if (d < -L / 2) d += L;
      return d;
    }
    layout() {
      return { l: "wheel", o: { title: "Turbo Circuit" } };
    }
    start() {
      this.go = true;
    }
    input(p, m) {
      if (m.t === "b" && m.d && m.b === "a") {
        const k = this.kartOf(p);
        if (k && !k.fin) this.useItem(k);
      }
    }
    update(dt) {
      this.fN++;
      this.fT += dt;
      if (this.fT >= 1) {
        const fps = this.fN / this.fT;
        this.fN = 0;
        this.fT = 0;
        if (fps < 27) this.ds = Math.max(0.45, this.ds - 0.12);
        else if (fps > 48) this.ds = Math.min(1, this.ds + 0.04);
      }
      dt = Math.min(dt, 0.05);
      this.t += dt;
      const hum = this.karts.filter((k) => !k.bot), zs = hum.map((k) => k.z), bestH = Math.max.apply(null, zs), worstH = Math.min.apply(null, zs);
      for (let i = 0; i < this.karts.length; i++) this.drive(this.karts[i], dt, bestH, worstH);
      this.bump(dt);
      this.hazards(dt);
      this.boxes.forEach((s) => s.box.forEach((b) => {
        if (b.t > 0) b.t -= dt;
      }));
      this.rank = this.karts.slice().sort((a, b) => a.fin && b.fin ? a.fin - b.fin : a.fin ? -1 : b.fin ? 1 : b.z - a.z);
      this.rank.forEach((k, i) => {
        k.place = i + 1;
      });
      const e = this.views[0].k;
      this.engine.set(Math.min(1.3, e.v / MAXV), this.go && !e.fin);
      const all = hum.every((k) => k.fin);
      if (!this.ended && (all && this.t - this.lastFin > 2.4 || this.firstFin && this.t - this.firstFin > 30)) {
        this.ended = true;
        this.engine.set(0, false);
        this.api.end(this.rank.map((k) => ({ p: k.p, label: k.fin ? fmtTime(k.fin) : "Still racing" })), this.th.name + " results");
      }
    }
    drive(k, dt, bestH, worstH) {
      const c = this.seg(k.z).c, sp = k.v / MAXV, auto = k.bot || k.fin || k.p.connected === false, inp = k.p.in, api = this.api;
      k.boostT = Math.max(0, k.boostT - dt);
      k.shieldT = Math.max(0, k.shieldT - dt);
      k.cloudT = Math.max(0, k.cloudT - dt);
      k.msgT = Math.max(0, k.msgT - dt);
      if (k.roul > 0) {
        k.roul -= dt;
        if (k.roul <= 0) {
          k.item = k.next;
          k.next = null;
          if (!k.bot) api.sfx.ok();
        }
      }
      if (!this.go) return;
      let steer = 0, top = MAXV;
      if (auto) {
        k.drift = 0;
        k.laneT -= dt;
        if (k.laneT <= 0) {
          k.laneT = rand(2, 5);
          k.lane = rand(-0.62, 0.62);
        }
        let tx = clamp(k.lane + clamp(c * 0.07, -0.32, 0.32), -0.8, 0.8);
        for (let i = 0; i < this.karts.length; i++) {
          const o = this.karts[i];
          if (o !== k) {
            const d = this.diff(o.z, k.z);
            if (d > 0 && d < 700 && Math.abs(o.x - k.x) < 0.34) tx = clamp(k.x + (k.x >= o.x ? 0.5 : -0.5), -0.85, 0.85);
          }
        }
        if (k.skill > 0.93) for (let i = 0; i < this.goo.length; i++) {
          const q2 = this.goo[i], d = this.diff(q2.z, k.z);
          if (d > 0 && d < 900 && Math.abs(q2.x - k.x) < 0.3) tx = clamp(k.x + (k.x >= q2.x ? 0.45 : -0.45), -0.85, 0.85);
        }
        const mv = 1.25 * dt * Math.min(1, sp * 2);
        steer = clamp((tx - k.x) * 4, -1, 1);
        k.x += clamp(tx - k.x, -mv, mv);
        top *= (k.bot ? k.skill * this.cpu : 0.96) * (1 - Math.min(0.1, Math.abs(c) * 0.014));
        if (k.bot) {
          const lead = k.z - bestH, lag = worstH - k.z;
          if (lead > 16e3) top *= 0.86;
          else if (lead > 7e3) top *= 0.93;
          else if (lag > 7e3) top *= 1.06;
        }
        if (k.item) {
          k.useT -= dt;
          if (k.useT <= 0) {
            this.useItem(k);
            k.useT = rand(1.5, 5);
          }
        }
      } else {
        steer = clamp(inp.x * 1.2 + (inp.b.r ? 1 : 0) - (inp.b.l ? 1 : 0), -1, 1);
        if (Math.abs(steer) < 0.07) steer = 0;
        let want = !!(inp.b.b || inp.b.u);
        if (k.spinT > 0) {
          steer = 0;
          want = false;
        }
        if (!k.drift && want && Math.abs(steer) > 0.25 && sp > 0.45) {
          k.drift = sign(steer);
          k.charge = 0;
          api.sfx.drift();
        }
        if (k.drift && (!want || sp < 0.3)) {
          const tier = k.charge >= 2.4 ? 3 : k.charge >= 1.4 ? 2 : k.charge >= 0.65 ? 1 : 0;
          if (tier && sp >= 0.3) {
            k.boostT = Math.max(k.boostT, [0, 0.55, 1.05, 1.7][tier]);
            api.sfx.boost();
            api.rumble(k.p, 60 + tier * 40);
          }
          k.drift = 0;
          k.charge = 0;
        }
        let turn = steer;
        if (k.drift) {
          turn = k.drift * 0.5 + steer * 0.8;
          k.charge += dt * (0.5 + 0.6 * Math.max(0, steer * k.drift));
          if (Math.random() < dt * 7) api.sfx.drift();
        }
        k.x += turn * 2.3 * Math.min(1, sp * 1.7) * dt - c * Math.min(1.15, sp) * 0.31 * (k.drift ? 0.8 : 1) * dt;
      }
      if (k.spinT > 0) k.spinT -= dt;
      if (Math.abs(k.x) > 2.3) {
        k.x = 2.3 * sign(k.x);
        top *= 0.35;
      }
      if (k.boostT > 0) top = MAXV * 1.32;
      else {
        if (Math.abs(k.x) > 1.08) top *= 0.5;
        if (k.cloudT > 0) top *= 0.6;
      }
      if (k.spinT > 0) top = MAXV * 0.22;
      k.v = k.v < top ? Math.min(top, k.v + MAXV * (k.boostT > 0 ? 0.9 : 0.27) * dt) : Math.max(top, k.v - MAXV * 0.55 * dt);
      const z0 = k.z;
      k.z += k.v * dt;
      k.bg += c * (k.v / MAXV) * dt * 0.022;
      k.vis += (clamp(steer + k.drift * 0.6, -1, 1) - k.vis) * Math.min(1, dt * 9);
      const L = this.L, N = this.N;
      for (let s = Math.floor(z0 / SEG) + 1, e = Math.floor(k.z / SEG); s <= e; s++) {
        const sg = this.segs[(s % N + N) % N];
        if (sg.pad != null && Math.abs(sg.pad - k.x) < 0.3 && k.spinT <= 0) {
          if (!k.bot && k.boostT < 0.3) {
            api.sfx.boost();
            api.rumble(k.p, 60);
          }
          k.boostT = Math.max(k.boostT, 0.85);
        }
        if (sg.box) for (let q2 = 0; q2 < sg.box.length; q2++) {
          const bx = sg.box[q2];
          if (bx.t <= 0 && !k.item && k.roul <= 0 && Math.abs(bx.off - k.x) < 0.25) {
            bx.t = 3.5;
            k.roul = 0.9;
            k.next = this.pickItem(k);
            if (!k.bot) {
              api.sfx.coin();
              api.rumble(k.p, 40);
            }
          }
        }
      }
      const lap = Math.floor(k.z / L);
      if (!k.fin && lap > Math.floor(z0 / L) && lap > 0) {
        if (lap >= LAPS) {
          k.fin = this.t;
          if (!k.bot) {
            if (!this.firstFin) this.firstFin = this.t;
            this.lastFin = this.t;
            api.sfx.cheer();
            api.rumble(k.p, 400);
          }
        } else if (!k.bot) {
          k.msg = lap === LAPS - 1 ? "Final lap" : "Lap " + (lap + 1);
          k.msgT = 2.2;
          if (lap === LAPS - 1) api.sfx.whistle();
          else api.sfx.count(1);
        }
      }
    }
    pickItem(k) {
      const r = (k.place - 1) / 7;
      return pick(r < 0.2 ? ["goo", "goo", "shield", "shield", "ball"] : r < 0.6 ? ["ball", "ball", "boost", "goo", "shield", "boost"] : ["boost", "boost", "boost", "cloud", "ball", "cloud"]);
    }
    useItem(k) {
      const it = k.item;
      if (!it || !this.go) return;
      k.item = null;
      const s = this.api.sfx, me = !k.bot;
      if (it === "boost") {
        k.boostT = 1.7;
        if (me) s.boost();
      } else if (it === "shield") {
        k.shieldT = 9;
        if (me) s.pop();
      } else if (it === "goo") {
        this.goo.push({ z: k.z - 340, x: k.x, own: k, t: 0 });
        if (me) s.splat();
      } else if (it === "ball") {
        this.balls.push({ z: k.z + 320, x: k.x, v: Math.max(k.v, MAXV * 0.7) + MAXV * 0.85, own: k, t: 0 });
        if (me) s.whoosh();
      } else if (it === "cloud") {
        let tg = null;
        for (let i = 0; i < this.rank.length && !tg; i++) if (this.rank[i] !== k && !this.rank[i].fin) tg = this.rank[i];
        if (tg) {
          if (tg.shieldT > 0) tg.shieldT = 0;
          else {
            tg.cloudT = 3.6;
            if (!tg.bot) {
              this.api.rumble(tg.p, 250);
              tg.msg = "Rain cloud from " + k.p.name;
              tg.msgT = 2;
            }
          }
        }
        if (me || tg && !tg.bot) s.zap();
      }
      if (me) this.api.rumble(k.p, 50);
    }
    hit(k) {
      if (k.shieldT > 0) {
        k.shieldT = 0;
        if (!k.bot) this.api.sfx.pop();
        return;
      }
      if (k.spinT > 0) return;
      k.spinT = 1.15;
      k.v *= 0.35;
      k.boostT = 0;
      k.drift = 0;
      k.charge = 0;
      if (!k.bot) {
        this.api.sfx.crash();
        this.api.rumble(k.p, 350);
      }
    }
    hazards(dt) {
      const ks = this.karts;
      for (let n = this.goo.length - 1; n >= 0; n--) {
        const q2 = this.goo[n];
        q2.t += dt;
        let gone = q2.t > 45;
        for (let i = 0; i < ks.length && !gone; i++) {
          const k = ks[i];
          if ((k !== q2.own || q2.t > 1) && Math.abs(this.diff(k.z, q2.z)) < 170 && Math.abs(k.x - q2.x) < 0.24) {
            this.hit(k);
            gone = true;
          }
        }
        if (gone) this.goo.splice(n, 1);
      }
      for (let n = this.balls.length - 1; n >= 0; n--) {
        const b = this.balls[n];
        b.t += dt;
        b.z += b.v * dt;
        let gone = b.t > 4, tg = null, best = 5e3;
        for (let i = 0; i < ks.length; i++) {
          const k = ks[i];
          if (k === b.own) continue;
          const d = this.diff(k.z, b.z);
          if (Math.abs(d) < 240 && Math.abs(k.x - b.x) < 0.27) {
            this.hit(k);
            gone = true;
            break;
          }
          if (d > 0 && d < best) {
            best = d;
            tg = k;
          }
        }
        if (tg) b.x += clamp(tg.x - b.x, -0.9 * dt, 0.9 * dt);
        if (gone) this.balls.splice(n, 1);
      }
    }
    bump(dt) {
      const ks = this.karts;
      for (let a = 0; a < ks.length; a++) for (let b = a + 1; b < ks.length; b++) {
        const A = ks[a], B = ks[b], d = this.diff(A.z, B.z), dx = A.x - B.x;
        if (Math.abs(d) < 340 && Math.abs(dx) < 0.3) {
          const push = Math.min(0.3 - Math.abs(dx), 1.7 * dt) * 0.5, s = dx >= 0 ? 1 : -1;
          A.x += s * push;
          B.x -= s * push;
          const rear = d > 0 ? B : A, front = d > 0 ? A : B;
          if (rear.boostT <= 0 && rear.v > front.v) rear.v = Math.max(front.v * 0.97, rear.v - MAXV * 1.5 * dt);
        }
      }
    }
    draw(g2) {
      const n = this.views.length;
      for (let i = 0; i < n; i++) this.view(g2, this.views[i]);
      if (n > 1) {
        g2.fillStyle = INK;
        g2.fillRect(0, H / 2 - 4, W, 8);
        if (n > 2) g2.fillRect(W / 2 - 4, 0, 8, H);
      }
      if (n === 3) this.board(g2, W / 2 + 4, H / 2 + 4, W / 2 - 4, H / 2 - 4);
      if (n === 1) return;
      const w = 640, x0 = W / 2 - w / 2, y = H / 2, total2 = this.L * LAPS;
      fillRR(g2, x0 - 36, y - 25, w + 72, 50, 25, "rgba(12,10,34,0.85)");
      fillRR(g2, x0, y - 4, w, 8, 4, "rgba(255,255,255,0.22)");
      for (let i = 1; i < LAPS; i++) fillRR(g2, x0 + w * i / LAPS - 2, y - 10, 4, 20, 2, "rgba(255,255,255,0.4)");
      for (let i = this.rank.length - 1; i >= 0; i--) {
        const k = this.rank[i], x = x0 + clamp(k.z / total2, 0, 1) * w;
        if (k.bot) {
          circle(g2, x, y, 9, INK);
          circle(g2, x, y, 7, pcolor(k.p));
        }
      }
      for (let i = this.rank.length - 1; i >= 0; i--) {
        const k = this.rank[i], x = x0 + clamp(k.z / total2, 0, 1) * w;
        if (!k.bot) {
          circle(g2, x, y, 18, "#fff");
          beanBadge(g2, x, y, 15, k.p);
        }
      }
    }
    board(g2, x, y, w, h) {
      g2.fillStyle = "#17153B";
      g2.fillRect(x, y, w, h);
      text(g2, this.th.name, x + w / 2, y + 50, 40, SUN, "center", 700);
      this.rank.forEach((k, i) => {
        const ry = y + 96 + i * 52;
        fillRR(g2, x + 90, ry - 22, w - 180, 44, 22, k.bot ? "rgba(255,255,255,0.06)" : rgba(pcolor(k.p), 0.3));
        text(g2, ORD[i], x + 130, ry + 1, 28, CREAM, "left", 700);
        beanBadge(g2, x + 240, ry, 19, k.p);
        textFit(g2, k.p.name, x + 276, ry + 1, w - 520, 28, CREAM, "left", 500);
        text(g2, k.fin ? fmtTime(k.fin) : "Lap " + clamp(Math.floor(k.z / this.L) + 1, 1, LAPS), x + w - 120, ry + 1, 24, rgba(CREAM, 0.7), "right", 500);
      });
    }
    view(g2, v) {
      const k = v.k, vw = v.w, vh = v.h, hy = Math.round(vh * 0.42), th = this.th, segs = this.segs, N = this.N, u = vh / 1080, t = this.t, M = Math.ceil(vw * 0.07) + 30;
      if (k.fov == null) {
        k.fov = 0;
        k.roll = 0;
      }
      k.fov += ((k.boostT > 0 ? 1 : 0) - k.fov) * 0.12;
      k.roll += (clamp(k.vis * 0.04 + k.drift * 0.02, -0.06, 0.06) - k.roll) * 0.1;
      const s = vh * 8 / 9 * (1 - 0.09 * k.fov);
      const zc = this.wrap(k.z - PZ), bi = Math.floor(zc / SEG) % N, bp = zc % SEG / SEG, camY = this.yAt(k.z) + CAM_H, camX = k.x * ROAD * 0.9;
      const n = Math.min(MAXN, Math.round(v.dist * (0.7 + 0.3 * getQuality()) * this.ds));
      g2.save();
      g2.beginPath();
      g2.rect(v.x, v.y, vw, vh);
      g2.clip();
      g2.translate(v.x, v.y);
      g2.save();
      g2.translate(vw / 2 + (k.spinT > 0 ? Math.sin(t * 70) * 9 * u : 0), vh * 0.6);
      g2.rotate(-k.roll);
      g2.translate(-vw / 2, -vh * 0.6);
      g2.drawImage(skyImg(th), -M, -M, vw + 2 * M, hy + 2 + M);
      const bh2 = vh * 0.25, bw2 = bh2 * 5.12, bg = bgImg(th);
      for (let x = -((k.bg % 1 + 1) % 1) * bw2 - bw2; x < vw + M; x += bw2) g2.drawImage(bg, x, hy - bh2 + 2, bw2 + 1, bh2);
      g2.fillStyle = this.G[0][FOG - 1];
      g2.fillRect(-M, hy, vw + 2 * M, vh - hy + M);
      let X = 0, dx = -(segs[bi].c * bp);
      for (let j = 0; j <= n; j++) {
        const sg = segs[(bi + j) % N], zr = (j - bp) * SEG;
        EX[j] = X;
        EYW[j] = sg.y;
        if (zr > 40) {
          const sc2 = CAM_D / zr * s;
          ES[j] = sc2;
          SX[j] = vw / 2 + sc2 * (X - camX);
          SY[j] = hy - sc2 * (sg.y - camY);
          SW[j] = sc2 * ROAD;
        } else ES[j] = 0;
        X += dx;
        dx += sg.c;
      }
      for (let j = 0; j <= n; j++) BUCK[j].length = 0;
      const put = (o, kind) => {
        const rel = this.diff(o.z, zc), j = Math.floor(rel / SEG + bp);
        if (rel > SEG && j >= 1 && j < n) BUCK[j].push({ o, kind, rel });
      };
      this.karts.forEach((o) => put(o, 0));
      this.goo.forEach((o) => put(o, 1));
      this.balls.forEach((o) => put(o, 2));
      const padT = Math.floor(t * 16);
      for (let j = n - 1; j >= 1; j--) {
        const sc2 = ES[j];
        if (!sc2) continue;
        const sg = segs[(bi + j) % N], f = Math.min(FOG - 1, Math.floor(j * j / (n * n) * FOG)), col = Math.floor(sg.i / 3) % 2, y1 = SY[j], y2 = SY[j + 1];
        if (y2 < y1 && y2 < vh + M && y1 > -M) {
          const yt = Math.floor(y2), yb = y1 + 1.5, x1 = SX[j], w1 = SW[j], x2 = SX[j + 1], w2 = SW[j + 1];
          g2.fillStyle = this.G[col][f];
          g2.fillRect(-M, yt, vw + 2 * M, Math.ceil(yb) - yt);
          quad(g2, x1, w1 * 1.3, yb, x2, w2 * 1.3, y2, this.V[col][f]);
          quad(g2, x1, w1 * 1.13, yb, x2, w2 * 1.13, y2, this.RM[col][f]);
          quad(g2, x1, w1, yb, x2, w2, y2 - 1, this.R[col][f]);
          if (sg.i < 2) {
            if (w1 > 24) for (let q2 = 0; q2 < 8; q2++) {
              g2.fillStyle = (q2 + sg.i) % 2 ? "#fdfdfd" : "#1d1b33";
              g2.beginPath();
              g2.moveTo(x1 - w1 + q2 * w1 / 4, yb);
              g2.lineTo(x1 - w1 + (q2 + 1) * w1 / 4, yb);
              g2.lineTo(x2 - w2 + (q2 + 1) * w2 / 4, y2);
              g2.lineTo(x2 - w2 + q2 * w2 / 4, y2);
              g2.fill();
            }
          } else if (col && w1 > 46) {
            const c = this.LN[f];
            quad(g2, x1 - w1 / 3, w1 * 0.028, yb, x2 - w2 / 3, w2 * 0.028, y2, c);
            quad(g2, x1 + w1 / 3, w1 * 0.028, yb, x2 + w2 / 3, w2 * 0.028, y2, c);
          }
          if (w1 > 60) {
            const c = this.LN[f];
            quad(g2, x1 - w1 * 0.93, w1 * 0.016, yb, x2 - w2 * 0.93, w2 * 0.016, y2, c);
            quad(g2, x1 + w1 * 0.93, w1 * 0.016, yb, x2 + w2 * 0.93, w2 * 0.016, y2, c);
          }
          if (sg.pad != null && w1 > 12) {
            const a = x1 + w1 * sg.pad, b = x2 + w2 * sg.pad, h1 = w1 * 0.2, h2 = w2 * 0.2, ph = ((sg.i - padT) % 3 + 3) % 3;
            quad(g2, a, h1, yb, b, h2, y2, ph ? "#ff7b00" : "#ffb703");
            g2.fillStyle = ph === 1 ? "#fff1a8" : "#ffd23f";
            g2.beginPath();
            g2.moveTo(a - h1 * 0.72, yb);
            g2.lineTo(a + h1 * 0.72, yb);
            g2.lineTo(b, y2);
            g2.fill();
          }
        }
        if (sg.sp && sc2 > 4e-3) {
          g2.globalAlpha = Math.min(1, (n - j) / (n * 0.22));
          for (let q2 = 0; q2 < sg.sp.length; q2++) {
            const sp = sg.sp[q2], dw = sp.w * sc2, dh = dw * sp.img.height / sp.img.width, x = SX[j] + SW[j] * sp.off - dw / 2;
            if (x < vw + M && x + dw > -M) g2.drawImage(sp.img, x, SY[j] - dh, dw, dh);
          }
          g2.globalAlpha = 1;
        }
        if (sg.box && j > 7) {
          const im = boxImg(), dw = 380 * sc2;
          for (let q2 = 0; q2 < sg.box.length; q2++) if (sg.box[q2].t <= 0) g2.drawImage(im, SX[j] + SW[j] * sg.box[q2].off - dw / 2, SY[j] - dw * 1.45 + Math.sin(t * 4 + q2) * 50 * sc2, dw, dw);
        }
        const B = BUCK[j];
        if (B.length) {
          if (B.length > 1) B.sort((a, b) => b.rel - a.rel);
          for (let q2 = 0; q2 < B.length; q2++) {
            const e = B[q2], o = e.o, pct = e.rel / SEG + bp - j, sc22 = CAM_D / e.rel * s, sx = vw / 2 + sc22 * (EX[j] + (EX[j + 1] - EX[j]) * pct + o.x * ROAD - camX), sy = hy - sc22 * (EYW[j] + (EYW[j + 1] - EYW[j]) * pct - camY);
            if (e.kind === 1) {
              const dw = 560 * sc22;
              g2.drawImage(gooImg(), sx - dw / 2, sy - dw * 0.3, dw, dw * 0.46);
            } else if (e.kind === 2) {
              const dw = 300 * sc22, hop = Math.abs(Math.sin(o.t * 9)) * 280 * sc22;
              oval(g2, sx, sy, dw * 0.4, dw * 0.1, "rgba(0,0,0,0.3)");
              g2.drawImage(ballImg(), sx - dw / 2, sy - dw - hop, dw, dw);
            } else if (o === k || e.rel > PZ - 260) this.kart(g2, o, sx, sy, sc22, o === k, vw, u);
            else if (e.rel > PZ - 620) {
              g2.globalAlpha = clamp((e.rel - (PZ - 620)) / 360, 0, 1);
              this.kart(g2, o, sx, sy, sc22, false, vw, u);
              g2.globalAlpha = 1;
            }
          }
        }
      }
      g2.restore();
      if (k.boostT > 0) {
        g2.strokeStyle = "rgba(255,255,255,0.55)";
        g2.lineWidth = 6 * u;
        g2.beginPath();
        for (let i = 0; i < 16; i++) {
          const a = i / 16 * TAU + 0.2, r0 = vh * (0.42 + (t * 2.6 + i * 0.37) % 1 * 0.34), cx = vw / 2, cy = hy + vh * 0.12;
          g2.moveTo(cx + Math.cos(a) * r0 * 1.5, cy + Math.sin(a) * r0 * 0.8);
          g2.lineTo(cx + Math.cos(a) * (r0 + vh * 0.13) * 1.5, cy + Math.sin(a) * (r0 + vh * 0.13) * 0.8);
        }
        g2.stroke();
      }
      if (k.cloudT > 0) {
        g2.fillStyle = "rgba(20,30,70,0.2)";
        g2.fillRect(0, 0, vw, vh);
        g2.strokeStyle = "rgba(160,215,255,0.6)";
        g2.lineWidth = 4 * u;
        g2.beginPath();
        for (let i = 0; i < 26; i++) {
          const x = (i * 137 + t * 900) % (vw + 200) - 100, y = (i * 211 + t * 1500) % vh;
          g2.moveTo(x, y);
          g2.lineTo(x - 18 * u, y + 60 * u);
        }
        g2.stroke();
      }
      this.hud(g2, v, k, Math.max(u, 0.62));
      g2.restore();
    }
    kart(g2, o, sx, sy, sc2, own, vw, u) {
      const dw = KW * sc2, dh = dw * KART_H / KART_W, t = this.t, sp = o.v / MAXV;
      if (sx < -dw || sx > vw + dw || dw < 4) return;
      let fr = o.vis > 0.3 ? 1 : o.vis < -0.3 ? -1 : 0, wob = 0;
      if (o.spinT > 0) {
        fr = [-1, 0, 1, 0][Math.floor(o.spinT * 14) % 4];
        wob = Math.sin(o.spinT * 32) * dw * 0.07;
      }
      if (Math.abs(o.x) > 1.08 && o.v > MAXV * 0.15) for (let i = 0; i < 4; i++) {
        const ph = (t * 3 + i * 0.25) % 1;
        circle(g2, sx + (i % 2 ? 1 : -1) * dw * (0.3 + ph * 0.25), sy - dh * (0.1 + ph * 0.4), dw * (0.05 + ph * 0.09), "rgba(255,255,255," + (0.4 * (1 - ph)).toFixed(2) + ")");
      }
      if (o.drift) for (let i = 0; i < 3; i++) {
        const ph = (t * 4 + i / 3) % 1;
        circle(g2, sx - o.drift * dw * (0.4 + ph * 0.12) + (i - 1) * dw * 0.04, sy - dh * (0.04 + ph * 0.3), dw * (0.045 + ph * 0.09), "rgba(255,255,255," + (0.34 * (1 - ph)).toFixed(2) + ")");
      }
      const img = kartImg(o.p.color, fr), lean = o.spinT > 0 ? 0 : o.vis * 0.06 + o.drift * 0.09, hop = Math.abs(Math.sin(t * 31 + o.place)) * dw * 8e-3 * Math.min(1, sp * 1.5);
      if (lean) {
        g2.save();
        g2.translate(sx + wob, sy);
        g2.rotate(lean);
        g2.drawImage(img, -dw / 2, -dh * 0.92 - hop, dw, dh);
        g2.restore();
      } else g2.drawImage(img, sx - dw / 2 + wob, sy - dh * 0.92 - hop, dw, dh);
      if (o.boostT > 0) {
        const fl = 0.75 + Math.random() * 0.5;
        for (let sd = -1; sd <= 1; sd += 2) {
          const fx = sx + sd * dw * 0.175, fy = sy - dh * 0.16;
          circle(g2, fx, fy, dw * 0.085 * fl, "rgba(255,123,0,0.85)");
          circle(g2, fx, fy, dw * 0.055 * fl, "#ffd23f");
          circle(g2, fx, fy, dw * 0.028 * fl, "#fffbe6");
        }
      }
      if (o.drift) {
        const tier = o.charge >= 2.4 ? 3 : o.charge >= 1.4 ? 2 : o.charge >= 0.65 ? 1 : 0, wx = sx - o.drift * dw * 0.4, wy = sy - dh * 0.05;
        g2.strokeStyle = ["#ffffff", "#45f0ff", "#ffd23f", "#ff8fd8"][tier];
        g2.lineWidth = Math.max(2, dw * (0.014 + tier * 7e-3));
        g2.lineCap = "round";
        g2.beginPath();
        for (let i = 0; i < 6 + tier * 3; i++) {
          const a = -Math.PI / 2 - o.drift * (0.2 + Math.random() * 1.1), len = dw * (0.07 + Math.random() * (0.11 + tier * 0.06));
          g2.moveTo(wx, wy);
          g2.lineTo(wx + Math.cos(a) * len, wy + Math.sin(a) * len);
        }
        g2.stroke();
      }
      if (o.shieldT > 0) {
        circle(g2, sx, sy - dh * 0.45, dw * 0.6, "rgba(120,220,255,0.22)");
        ring(g2, sx, sy - dh * 0.45, dw * 0.6, "rgba(233,251,255,0.85)", Math.max(2, dw * 0.025));
      }
      if (o.cloudT > 0) cloudShape(g2, sx, sy - dh * 1.1, dw * 0.4, true);
      if (!own && dw > (o.bot ? 120 : 40)) {
        const fs = clamp(dw * 0.16, 15, 34 * Math.max(u, 0.7)), y = sy - dh * (o.cloudT > 0 ? 1.5 : 1);
        outlineText(g2, o.p.name, sx, y, fs, o.bot ? CREAM : pcolor(o.p), INK, fs * 0.28, "center", 700);
      }
    }
    hud(g2, v, k, m) {
      const vw = v.w, vh = v.h, col = pcolor(k.p), lap = clamp(Math.floor(k.z / this.L) + 1, 1, LAPS), t = this.t;
      const rh = 44 * m;
      this.rank.forEach((o, i) => {
        const y = 22 * m + i * rh + rh / 2, me = o === k, wd = (o.bot && !me ? 104 : 270) * m;
        fillRR(g2, 20 * m, y - rh * 0.44, wd, rh * 0.88, rh * 0.44, me ? SUN : "rgba(12,10,34,0.66)");
        text(g2, String(i + 1), 44 * m, y + 1, 24 * m, me ? INK : CREAM, "center", 700);
        beanBadge(g2, 86 * m, y, 15 * m, o.p);
        if (!o.bot || me) textFit(g2, o.p.name, 112 * m, y + 1, 150 * m, 22 * m, me ? INK : CREAM, "left", 700);
      });
      fillRR(g2, vw - 254 * m, 24 * m, 230 * m, 76 * m, 38 * m, "rgba(12,10,34,0.72)");
      text(g2, "Lap " + lap + " of " + LAPS, vw - 139 * m, 64 * m, 34 * m, CREAM, "center", 700);
      const mp = this.mini, ms = 190 * m, mx = vw - 139 * m, my = 228 * m, at = (o) => mp[Math.floor(this.wrap(o.z) / SEG / 3) % mp.length];
      g2.lineJoin = "round";
      g2.beginPath();
      for (let i = 0; i < mp.length; i++) {
        const q2 = mp[i];
        if (i) g2.lineTo(mx + q2[0] * ms, my + q2[1] * ms);
        else g2.moveTo(mx + q2[0] * ms, my + q2[1] * ms);
      }
      g2.closePath();
      g2.strokeStyle = "rgba(12,10,34,0.72)";
      g2.lineWidth = 17 * m;
      g2.stroke();
      g2.strokeStyle = "rgba(255,255,255,0.92)";
      g2.lineWidth = 6 * m;
      g2.stroke();
      for (let i = this.rank.length - 1; i >= 0; i--) {
        const o = this.rank[i];
        if (o.bot) {
          const q2 = at(o);
          circle(g2, mx + q2[0] * ms, my + q2[1] * ms, 7 * m, INK);
          circle(g2, mx + q2[0] * ms, my + q2[1] * ms, 5 * m, pcolor(o.p));
        }
      }
      for (let i = this.rank.length - 1; i >= 0; i--) {
        const o = this.rank[i];
        if (!o.bot) {
          const q2 = at(o);
          circle(g2, mx + q2[0] * ms, my + q2[1] * ms, (o === k ? 13 : 10) * m, "#ffffff");
          circle(g2, mx + q2[0] * ms, my + q2[1] * ms, (o === k ? 9 : 7) * m, pcolor(o.p));
        }
      }
      outlineText(g2, ORD[k.place - 1], 34 * m, vh - 92 * m, 150 * m, col, INK, 18 * m, "left", 700);
      const bx = vw - 200 * m, by = vh - 200 * m, bs = 168 * m, shown = k.roul > 0 ? Object.keys(ITEMS)[Math.floor(t * 14) % 5] : k.item;
      fillRR(g2, bx, by, bs, bs, 40 * m, "rgba(12,10,34,0.78)");
      g2.strokeStyle = k.item ? SUN : "rgba(255,255,255,0.3)";
      g2.lineWidth = (k.item ? 7 + Math.sin(t * 8) * 2 : 5) * m;
      g2.beginPath();
      g2.roundRect(bx, by, bs, bs, 40 * m);
      g2.stroke();
      if (shown) {
        itemIcon(g2, shown, bx + bs / 2, by + bs / 2 - 8 * m, 52 * m);
        text(g2, k.roul > 0 ? "..." : ITEMS[shown], bx + bs / 2, by + bs - 22 * m, 22 * m, CREAM, "center", 700);
      } else text(g2, "ITEM", bx + bs / 2, by + bs / 2, 26 * m, "rgba(255,255,255,0.3)", "center", 700);
      if (k.fin) {
        g2.fillStyle = "rgba(12,10,34,0.35)";
        g2.fillRect(0, 0, vw, vh);
        outlineText(g2, "Finished " + ORD[k.place - 1], vw / 2, vh * 0.34, 120 * m, SUN, INK, 18 * m, "center", 700);
        text(g2, fmtTime(k.fin), vw / 2, vh * 0.34 + 100 * m, 48 * m, CREAM, "center", 700);
      } else if (k.msgT > 0) {
        const a = clamp(k.msgT / 0.3, 0, 1);
        g2.globalAlpha = a;
        outlineText(g2, k.msg, vw / 2, vh * 0.26, 84 * m, CREAM, INK, 14 * m, "center", 700);
        g2.globalAlpha = 1;
      } else if (!this.go) {
      } else if (t < 5 && k.p.local) text(g2, "Left and right steer. OK uses an item. Up drifts.", vw / 2, vh * 0.2, 34 * m, CREAM, "center", 700);
      if (k.p.connected === false && !k.fin) text(g2, k.p.name + " is reconnecting. The kart drives itself for now.", vw / 2, vh * 0.16, 30 * m, CREAM, "center", 700);
    }
    destroy() {
      this.engine.stop();
      dropSprites("tc-");
    }
  };
  var kart_default = {
    id: "kart",
    name: "Turbo Circuit",
    blurb: "Twelve-kart racing for up to four on a split screen, in full 3D on a PC. Drift, slipstream, jump ramps, grab coins and items.",
    min: 1,
    max: 4,
    kind: "race",
    onDrop: "continue",
    options: [{ id: "track", name: "Track", choices: THEMES.map((th) => th.name) }, { id: "cpu", name: "Computer karts", choices: ["Easy", "Normal", "Fast"], def: 1 }, { id: "eng", name: "Engine", choices: ["Gentle", "Fast", "Turbo"], def: 1 }, { id: "look", name: "Look", choices: ["3D where it can", "Classic"] }],
    howto: [["tilt", "Hold the phone sideways and tilt to steer. It accelerates by itself."], ["hold", "Hold DRIFT in a corner, let go for a boost"], ["tap", "ITEM uses what you picked up from a box"], ["hold", "Hold DRIFT just before GO for a rocket start. Press it off a ramp for a trick."]],
    cover(g2, w, h, t) {
      const th = THEMES[0];
      g2.drawImage(skyImg(th), 0, 0, w, h * 0.46);
      g2.drawImage(bgImg(th), 0, h * 0.46 - w * 0.19, w, w * 0.195);
      g2.fillStyle = th.g[0];
      g2.fillRect(0, h * 0.455, w, h * 0.55);
      poly(g2, [w * 0.47, h * 0.455, w * 0.53, h * 0.455, w * 1.16, h, -w * 0.16, h], "#ffffff");
      poly(g2, [w * 0.474, h * 0.455, w * 0.526, h * 0.455, w * 1.08, h, -w * 0.08, h], th.r[0]);
      for (let i = 0; i < 5; i++) {
        const a = (i + t * 1.5 % 1) / 5, b2 = a + 0.07, ya = h * (0.455 + a * a * 0.545), yb = h * (0.455 + b2 * b2 * 0.545), wa = w * (4e-3 + a * a * 0.03), wb = w * (4e-3 + b2 * b2 * 0.03);
        poly(g2, [w / 2 - wa, ya, w / 2 + wa, ya, w / 2 + wb, yb, w / 2 - wb, yb], "#ffffff");
      }
      const b = Math.sin(t * 2.2) * w * 0.025, kw = w * 0.34;
      g2.drawImage(kartImg(1, -1), w * 0.14 + b, h * 0.36, kw * 0.78, kw * 0.78 * KART_H / KART_W);
      g2.drawImage(kartImg(0, 1), w * 0.5 - b, h * 0.44, kw, kw * KART_H / KART_W);
    },
    create: (api) => {
      if (window.HBK3D && !(api.opt && api.opt.look === 1)) {
        try {
          return window.HBK3D.create(api, HBX);
        } catch (e) {
          if (window.hbLog) window.hbLog("k3d_fail", { msg: String(e && e.message).slice(0, 200) }, "k3d");
        }
      }
      return new Race(api);
    }
  };

  // src/screen/games/bowling.js
  var LW = 0.53;
  var GUT = 0.24;
  var HEAD = 18.29;
  var BR2 = 0.109;
  var PR = 0.06;
  var FOC = 1100;
  var CAMH = 1.55;
  var HY = 300;
  var MB = 6.3;
  var MP = 1.5;
  var CAM0 = -3.2;
  var SPOTS = [];
  for (let r = 0; r < 4; r++) for (let i = 0; i <= r; i++) SPOTS.push([(i - r / 2) * 0.3048, HEAD + r * 0.264]);
  var pinImg = () => sprite("bowl-pin", 80, 250, (c) => {
    c.fillStyle = "#fdfbf4";
    c.beginPath();
    c.moveTo(26, 244);
    c.bezierCurveTo(-6, 190, 4, 120, 26, 92);
    c.bezierCurveTo(32, 76, 22, 60, 22, 40);
    c.bezierCurveTo(22, 8, 58, 8, 58, 40);
    c.bezierCurveTo(58, 60, 48, 76, 54, 92);
    c.bezierCurveTo(76, 120, 86, 190, 54, 244);
    c.closePath();
    c.fill();
    c.fillStyle = "rgba(40,30,90,0.14)";
    c.beginPath();
    c.moveTo(54, 244);
    c.bezierCurveTo(86, 190, 76, 120, 54, 92);
    c.bezierCurveTo(48, 76, 58, 60, 58, 40);
    c.bezierCurveTo(58, 20, 48, 14, 44, 14);
    c.bezierCurveTo(52, 60, 40, 80, 46, 96);
    c.bezierCurveTo(64, 130, 66, 200, 44, 244);
    c.closePath();
    c.fill();
    c.fillStyle = "#ff5d73";
    c.fillRect(24, 70, 32, 8);
    c.fillRect(25, 84, 30, 6);
  });
  function total(frames, F, upTo) {
    const r = [];
    frames.forEach((f) => f.forEach((x) => r.push(x)));
    let s = 0, i = 0;
    const out = [];
    for (let f = 0; f < F && i < r.length; f++) {
      if (f === F - 1) {
        s += (r[i] || 0) + (r[i + 1] || 0) + (r[i + 2] || 0);
        i += 3;
      } else if (r[i] === 10) {
        s += 10 + (r[i + 1] || 0) + (r[i + 2] || 0);
        i += 1;
      } else if (r[i] + (r[i + 1] || 0) === 10) {
        s += 10 + (r[i + 2] || 0);
        i += 2;
      } else {
        s += r[i] + (r[i + 1] || 0);
        i += 2;
      }
      out.push(s);
    }
    return upTo ? out : s;
  }
  function marks(fr, last2) {
    const out = [];
    fr.forEach((n, i) => {
      if (n === 10 && (i === 0 || last2 && (fr[i - 1] === 10 || i === 2 && fr[0] + fr[1] === 10))) out.push("X");
      else if (i > 0 && out[i - 1] !== "X" && out[i - 1] !== "/" && fr[i - 1] + n === 10) out.push("/");
      else out.push(n === 0 ? "-" : String(n));
    });
    return out;
  }
  var Bowl = class {
    constructor(api) {
      this.api = api;
      this.humans = api.players;
      this.all = this.humans.concat(makeBots(this.humans.length < 2 ? 1 : 0, this.humans));
      this.F = [5, 10][(api.opt && api.opt.frames) | 0] || 5;
      this.all.forEach((p) => {
        p.bw = { frames: [] };
      });
      this.turn = 0;
      this.frame = 0;
      this.fx = new Particles(180);
      this.camY = CAM0;
      this.t = 0;
      this.sx = 0;
      this.sy = 0;
      this.sk = 0;
      this.live = false;
      this.rack();
      this.begin();
    }
    rack() {
      this.pins = SPOTS.map((q2, i) => ({ i, x: q2[0], y: q2[1], vx: 0, vy: 0, down: false, out: false, fall: 0, ang: 0 }));
    }
    cur() {
      return this.all[this.turn];
    }
    begin() {
      this.state = "aim";
      this.st = 0;
      this.aimX = 0;
      this.ball = null;
      this.meter = -1;
      this.msg = "";
      this.before = this.pins.length;
      if (this.live) this.api.layout();
    }
    start() {
      this.live = true;
      this.api.layout();
    }
    layout(p) {
      const c = this.cur();
      if (p === c && this.state === "aim") return { l: "swing", o: { title: "Bean Bowl", verb: "Swipe up to bowl", hint: "The arrows move you left and right" } };
      return { l: "wait", o: { title: "Bean Bowl", sub: p === c ? "Nice roll. Watch the TV." : c.name + " is bowling" } };
    }
    input(p, m) {
      if (p !== this.cur() || this.state !== "aim" || this.st < 0.4) return;
      if (m.t === "s") this.roll(m.p, m.m ? rand(-8e-3, 8e-3) : m.w * 0.06, m.m ? m.w * 0.8 : 0);
      else if (m.t === "b" && m.b === "a" && m.d) {
        if (this.meter < 0) this.meter = 0;
        else this.roll(0.25 + 0.75 * Math.abs(Math.sin(this.meter * 2.2)), rand(-0.01, 0.01), 0);
      }
    }
    roll(power, angle, hook) {
      const v = 4.6 + clamp(power, 0.1, 1) * 4.6, p = this.cur();
      this.ball = { x: this.aimX, y: 0.3, vx: Math.sin(angle) * v, vy: Math.cos(angle) * v, hook, gutter: false, gone: false, spin: 0, hit: false };
      this.state = "roll";
      this.st = 0;
      this.goneT = 0;
      this.api.sfx.roll();
      this.api.rumble(p, 40);
      if (this.live) this.api.layout(p);
    }
    hitPair(a, ma, ra, b, mb, rb) {
      const dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy, R = ra + rb;
      if (d2 >= R * R || d2 === 0) return 0;
      const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, ov = R - d, vn = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
      a.x -= nx * ov * mb / (ma + mb);
      a.y -= ny * ov * mb / (ma + mb);
      b.x += nx * ov * ma / (ma + mb);
      b.y += ny * ov * ma / (ma + mb);
      if (vn <= 0) return 0;
      const j = 1.55 * vn / (1 / ma + 1 / mb);
      a.vx -= j / ma * nx;
      a.vy -= j / ma * ny;
      b.vx += j / mb * nx;
      b.vy += j / mb * ny;
      this.nx = nx;
      this.ny = ny;
      return j;
    }
    topple(q2, dv) {
      if (!q2.down && dv > 0.4) {
        q2.down = true;
        q2.ang = (q2.vx >= 0 ? 1 : -1) * rand(0.9, 1.5);
      }
    }
    sim(dt) {
      const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n, b = this.ball, pins = this.pins, s = this.api.sfx;
      for (let k = 0; k < n; k++) {
        if (!b.gone) {
          if (!b.gutter) b.vx += b.hook * 0.35 * clamp(b.y / HEAD, 0, 1) * h;
          b.x += b.vx * h;
          b.y += b.vy * h;
          b.spin += b.vy * h / BR2;
          if (!b.gutter && Math.abs(b.x) > LW + 0.01 && b.y < HEAD - 0.5) {
            b.gutter = true;
            b.vx = 0;
            s.thud();
          }
          if (b.gutter) b.x += ((b.x > 0 ? 1 : -1) * (LW + GUT / 2) - b.x) * Math.min(1, h * 10);
          else if (Math.abs(b.x) > LW + GUT - BR2) {
            b.x = (b.x > 0 ? 1 : -1) * (LW + GUT - BR2);
            b.vx *= -0.3;
          }
          if (b.y > HEAD + 1.3) b.gone = true;
        }
        for (let i = 0; i < pins.length; i++) {
          const q2 = pins[i];
          if (q2.out) continue;
          if (!b.gone && !b.gutter) {
            const j = this.hitPair(b, MB, BR2, q2, MP, q2.down ? 0.085 : PR);
            if (j) {
              this.topple(q2, j / MP);
              if (!b.hit) {
                b.hit = true;
                s.strike();
                shake(8);
                this.api.rumble(this.cur(), 120);
              }
            }
          }
          for (let m = i + 1; m < pins.length; m++) {
            const o = pins[m];
            if (o.out) continue;
            const j = this.hitPair(q2, MP, q2.down ? 0.085 : PR, o, MP, o.down ? 0.085 : PR);
            if (j) {
              this.topple(q2, j / MP);
              this.topple(o, j / MP);
              if (j > 3 && Math.random() < 0.3) s.hit();
            }
          }
          q2.x += q2.vx * h;
          q2.y += q2.vy * h;
          const sp = Math.sqrt(q2.vx * q2.vx + q2.vy * q2.vy);
          if (sp > 0) {
            const ns = Math.max(0, sp - 2.4 * h) / sp;
            q2.vx *= ns;
            q2.vy *= ns;
          }
          if (Math.abs(q2.x) > LW + GUT - PR) {
            q2.x = (q2.x > 0 ? 1 : -1) * (LW + GUT - PR);
            q2.vx *= -0.5;
            q2.down = true;
          }
          if (q2.y > HEAD + 1.2 || q2.y < HEAD - 1.4) {
            q2.out = true;
            q2.down = true;
          }
        }
      }
    }
    update(dt) {
      this.t += dt;
      this.st += dt;
      this.fx.update(dt);
      const p = this.cur();
      if (this.state === "aim") {
        this.aimX = clamp(this.aimX + ((p.in.b.r ? 1 : 0) - (p.in.b.l ? 1 : 0)) * 0.45 * dt, -0.42, 0.42);
        if (this.meter >= 0) this.meter += dt;
        if (p.bot) {
          if (this.st > 1.6) {
            this.aimX = rand(-0.1, 0.16);
            this.roll(rand(0.62, 0.9), rand(-0.014, 0.014), rand(-0.3, 0.3));
          }
        } else if (p.connected === false && this.st > 3 || this.st > 30) this.roll(0.5, rand(-0.03, 0.03), 0);
        this.camY += (CAM0 - this.camY) * Math.min(1, dt * 5);
      } else if (this.state === "roll") {
        this.sim(dt);
        const b = this.ball;
        this.camY += (clamp(b.y - 3.4, CAM0, HEAD - 5.2) - this.camY) * Math.min(1, dt * 7);
        if (b.gone) {
          this.goneT += dt;
          const moving = this.pins.some((q2) => !q2.out && Math.abs(q2.vx) + Math.abs(q2.vy) > 0.08);
          if (this.goneT > 2.6 || this.goneT > 0.9 && !moving) this.score();
        }
      } else if (this.state === "show" && this.st > 2) this.advance();
      this.pins.forEach((q2) => {
        if (q2.down && q2.fall < 1) q2.fall = Math.min(1, q2.fall + dt * 4.5);
      });
    }
    score() {
      const standing = this.pins.filter((q2) => !q2.down).length, n = this.before - standing, p = this.cur(), fr = p.bw.frames[this.frame] || (p.bw.frames[this.frame] = []), fresh = this.before === 10, s = this.api.sfx;
      fr.push(n);
      this.state = "show";
      this.st = 0;
      if (fresh && n === 10) {
        this.msg = "Strike!";
        s.cheer();
        s.win();
        this.fx.burst(W / 2, 420, 70, { colors: CONFETTI, speed: 900, life: 1.8, size: 18, g: 900, shape: "s", vr: 9 });
        this.api.rumble(p, 400);
      } else if (!fresh && standing === 0) {
        this.msg = "Spare!";
        s.cheer();
        this.fx.burst(W / 2, 420, 36, { colors: CONFETTI, speed: 700, life: 1.5, size: 16, g: 900, shape: "s", vr: 9 });
      } else if (n === 0) {
        this.msg = this.ball.gutter ? "Gutter ball" : "Missed";
        s.lose();
      } else {
        this.msg = n + (n === 1 ? " pin" : " pins");
        s.ok();
      }
    }
    advance() {
      const p = this.cur(), fr = p.bw.frames[this.frame], last2 = this.frame === this.F - 1, standing = this.pins.filter((q2) => !q2.down).length;
      let again = false, reset = false;
      if (!last2) again = fr.length === 1 && fr[0] < 10;
      else if (fr.length === 1) {
        again = true;
        reset = fr[0] === 10;
      } else if (fr.length === 2 && (fr[0] === 10 || fr[0] + fr[1] === 10)) {
        again = true;
        reset = standing === 0;
      }
      if (again) {
        if (reset) this.rack();
        else {
          this.pins = this.pins.filter((q2) => !q2.down);
          this.pins.forEach((q2) => {
            q2.x = SPOTS[q2.i][0];
            q2.y = SPOTS[q2.i][1];
            q2.vx = q2.vy = 0;
          });
        }
      } else {
        this.rack();
        this.turn++;
        if (this.turn >= this.all.length) {
          this.turn = 0;
          this.frame++;
        }
        if (this.frame >= this.F) {
          this.state = "over";
          this.api.end(this.all.slice().sort((a, b) => total(b.bw.frames, this.F) - total(a.bw.frames, this.F)).map((q2) => ({ p: q2, label: total(q2.bw.frames, this.F) + " points" })), "Bean Bowl results");
          return;
        }
      }
      this.begin();
    }
    P(x, y, z) {
      const d = y - this.camY;
      if (d < 0.35) return false;
      const k = FOC / d;
      this.sx = W / 2 + x * k;
      this.sy = HY + (CAMH - (z || 0)) * k;
      this.sk = k;
      return true;
    }
    strip(g2, xl, xr, y0, y1, color) {
      y0 = Math.max(y0, this.camY + 0.5);
      if (y1 <= y0) return;
      this.P(xl, y0);
      const ax = this.sx, ay = this.sy;
      this.P(xr, y0);
      const bx = this.sx;
      this.P(xr, y1);
      const cx = this.sx, cy = this.sy;
      this.P(xl, y1);
      poly(g2, [ax, ay, bx, ay, cx, cy, this.sx, cy], color);
    }
    draw(g2) {
      const t = this.t, p = this.cur(), col = pcolor(p);
      g2.drawImage(sprite("bowl-bg", 480, 270, (k, w, h) => {
        k.fillStyle = vgrad(k, 0, h, [0, "#120f30", 0.3, "#2a1f5e", 1, "#17153B"]);
        k.fillRect(0, 0, w, h);
        for (let i = 0; i < 7; i++) {
          k.fillStyle = ["#ff5dd0", "#45f0ff", "#ffd23f"][i % 3];
          k.globalAlpha = 0.5;
          k.fillRect(0, 22 + i * 7, w, 2);
        }
        k.globalAlpha = 1;
      }), 0, 0, W, H);
      if (this.P(0, HEAD + 1.35, 0)) {
        const k = this.sk, y0 = this.sy;
        fillRR(g2, W / 2 - 2.4 * k, y0 - 1.7 * k, 4.8 * k, 1.7 * k, 0.1 * k, "#0d0b26");
        fillRR(g2, W / 2 - 1.5 * k, y0 - 1.5 * k, 3 * k, 0.6 * k, 0.12 * k, "#241a55");
        text(g2, "BEAN BOWL", W / 2, y0 - 1.2 * k, 0.36 * k, SUN, "center", 700);
        fillRR(g2, W / 2 - (LW + GUT) * k, y0 - 0.55 * k, (LW + GUT) * 2 * k, 0.55 * k, 0, "#07061a");
      }
      this.strip(g2, -7, 7, this.camY, HEAD + 1.35, "#241a55");
      for (let sd = -1; sd <= 1; sd += 2) {
        const o = sd * 2.05;
        this.strip(g2, o - LW - GUT, o + LW + GUT, 0, HEAD + 1.35, "#17122f");
        this.strip(g2, o - LW - GUT, o + LW + GUT, this.camY, 0, "#6d5a52");
        this.strip(g2, o - LW, o + LW, 0, HEAD + 1.2, "#8a7262");
      }
      this.strip(g2, -LW - GUT - 0.08, LW + GUT + 0.08, this.camY, HEAD + 1.35, "#4a3f8f");
      this.strip(g2, -LW - GUT, LW + GUT, 0, HEAD + 1.35, "#17122f");
      this.strip(g2, -LW - GUT, LW + GUT, this.camY, 0, "#d9a868");
      this.strip(g2, -LW, LW, 0, HEAD - 0.45, "#ecc184");
      this.strip(g2, -LW, LW, HEAD - 0.45, HEAD + 1.2, "#f6dcae");
      g2.strokeStyle = "rgba(120,70,20,0.2)";
      g2.lineWidth = 2;
      g2.beginPath();
      for (let i = -3; i <= 3; i++) {
        const x = i * LW / 3.5;
        if (this.P(x, Math.max(0, this.camY + 0.5))) {
          g2.moveTo(this.sx, this.sy);
          this.P(x, HEAD + 1.2);
          g2.lineTo(this.sx, this.sy);
        }
      }
      g2.stroke();
      if (this.P(0, 0) && this.sy < H + 40) {
        const y = this.sy, k = this.sk;
        g2.fillStyle = "#3a2a16";
        g2.fillRect(W / 2 - (LW + GUT) * k, y - 0.02 * k, (LW + GUT) * 2 * k, 0.045 * k);
      }
      for (let i = -3; i <= 3; i++) {
        const ay = 4.6 - Math.abs(i) * 0.18;
        if (this.P(i * 0.13, ay)) {
          const k = this.sk, x = this.sx, y = this.sy;
          this.P(i * 0.13, ay + 0.5);
          poly(g2, [x - 0.035 * k, y, x + 0.035 * k, y, this.sx, this.sy], "rgba(90,50,10,0.55)");
        }
      }
      if (this.state === "aim" && !p.bot) {
        g2.strokeStyle = rgba(col, 0.75);
        g2.lineWidth = 8;
        g2.lineCap = "round";
        g2.beginPath();
        for (let i = 0; i < 9; i++) {
          if (this.P(this.aimX, 0.8 + i * 0.9)) {
            const x = this.sx, y = this.sy;
            this.P(this.aimX, 1.25 + i * 0.9);
            g2.moveTo(x, y);
            g2.lineTo(this.sx, this.sy);
          }
        }
        g2.stroke();
      }
      const list = this.pins.filter((q2) => !q2.out);
      if (this.ball && !this.ball.gone) list.push(this.ball);
      list.sort((a, b) => b.y - a.y);
      const img = pinImg();
      for (let i = 0; i < list.length; i++) {
        const q2 = list[i];
        if (!this.P(q2.x, q2.y)) continue;
        const k = this.sk, x = this.sx, y = this.sy;
        if (q2 === this.ball) {
          const r = BR2 * k;
          oval(g2, x, y, r * 1.1, r * 0.3, "rgba(0,0,0,0.3)");
          circle(g2, x, y - r, r, col);
          circle(g2, x - r * 0.3, y - r * 1.35, r * 0.28, "rgba(255,255,255,0.4)");
          for (let hN = 0; hN < 3; hN++) {
            const a = q2.spin + hN * 0.5, c = Math.cos(a);
            if (c > -0.2) circle(g2, x + (hN - 1) * r * 0.3, y - r - Math.sin(a) * r * 0.75, r * 0.1 * Math.max(0.3, c), shade(col, -0.6));
          }
        } else {
          const w = 0.2 * k, h = w * 250 / 80;
          if (!q2.down) {
            oval(g2, x, y, w * 0.4, w * 0.12, "rgba(0,0,0,0.25)");
            g2.drawImage(img, x - w / 2, y - h * 0.97, w, h);
          } else {
            g2.save();
            g2.translate(x, y);
            g2.rotate(q2.ang * q2.fall);
            g2.globalAlpha = 0.95;
            g2.drawImage(img, -w / 2, -h * 0.97, w, h);
            g2.restore();
            g2.globalAlpha = 1;
          }
        }
      }
      if (this.camY < -1 && this.P(this.aimX, -0.55)) {
        const k = this.sk, x = this.sx, y = this.sy, thrown = this.state !== "aim";
        drawBean(g2, x - 0.3 * k, y, 0.66 * k, col, p.face, { back: true, squash: thrown ? 0.12 : Math.sin(t * 3) * 0.02, arms: [2.2, thrown ? -1.2 : 0.7] });
        if (!thrown) {
          const r = BR2 * k * 1.1;
          oval(g2, x, y, r, r * 0.3, "rgba(0,0,0,0.25)");
          circle(g2, x, y - 0.3 * k, r, shade(col, -0.2));
          circle(g2, x - r * 0.3, y - 0.3 * k - r * 0.35, r * 0.28, "rgba(255,255,255,0.4)");
        }
      }
      this.fx.draw(g2);
      this.board(g2);
      const dx = W - 250, dy = 150;
      fillRR(g2, dx - 130, dy - 110, 260, 250, 30, "rgba(12,10,34,0.8)");
      const up = {};
      this.pins.forEach((q2) => {
        if (!q2.down) up[q2.i] = 1;
      });
      SPOTS.forEach((sp, i) => {
        const x = dx + sp[0] / 0.3048 * 46, y = dy + 78 - (sp[1] - HEAD) / 0.264 * 44;
        if (up[i]) circle(g2, x, y, 17, CREAM);
        else ring(g2, x, y, 15, "rgba(255,255,255,0.22)", 4);
      });
      text(g2, "Frame " + Math.min(this.F, this.frame + 1) + " of " + this.F, dx, dy + 118, 24, rgba(CREAM, 0.75), "center", 700);
      if (this.state === "show") {
        outlineText(g2, this.msg, W / 2, 760, 170, this.msg === "Strike!" || this.msg === "Spare!" ? SUN : CREAM, INK, 22, "center", 700);
      } else if (this.state === "aim") {
        fillRR(g2, W / 2 - 330, 960, 660, 76, 38, "rgba(12,10,34,0.8)");
        beanBadge(g2, W / 2 - 286, 998, 28, p);
        textFit(g2, p.bot ? p.name + " is lining up" : p.local ? this.meter < 0 ? "Arrows move. Press OK to start your swing." : "Press OK again to let go" : p.name + ", swipe up to bowl", W / 2 + 24, 1e3, 540, 32, CREAM, "center", 700);
        if (this.meter >= 0) {
          const v = Math.abs(Math.sin(this.meter * 2.2));
          fillRR(g2, W / 2 - 300, 900, 600, 34, 17, "rgba(12,10,34,0.8)");
          fillRR(g2, W / 2 - 294, 906, 588 * v, 22, 11, v > 0.8 ? "#FF5D73" : SUN);
        }
        if (!p.bot && this.st > 20) text(g2, "Rolling for you in " + Math.ceil(30 - this.st), W / 2, 930, 28, rgba(CREAM, 0.8), "center", 700);
      }
    }
    board(g2) {
      const F = this.F, cw = F === 10 ? 46 : 78, nameW = 210, rowH = 66, w = nameW + F * cw + 84, x0 = 36, y0 = 32;
      this.all.forEach((p, r) => {
        const y = y0 + r * (rowH + 8), cur = r === this.turn && this.state !== "over", tots = total(p.bw.frames, F, true);
        fillRR(g2, x0, y, w, rowH, 20, cur ? "rgba(46,35,108,0.96)" : "rgba(12,10,34,0.8)");
        if (cur) {
          g2.strokeStyle = pcolor(p);
          g2.lineWidth = 5;
          g2.beginPath();
          g2.roundRect(x0, y, w, rowH, 20);
          g2.stroke();
        }
        beanBadge(g2, x0 + 36, y + rowH / 2, 24, p);
        textFit(g2, p.name, x0 + 68, y + rowH / 2 + 1, nameW - 76, 26, CREAM, "left", 700);
        for (let f = 0; f < F; f++) {
          const cx = x0 + nameW + f * cw, fr = p.bw.frames[f];
          fillRR(g2, cx + 2, y + 6, cw - 4, rowH - 12, 10, cur && f === this.frame ? "rgba(255,210,63,0.22)" : "rgba(255,255,255,0.07)");
          if (fr) {
            text(g2, marks(fr, f === F - 1).join(" "), cx + cw / 2, y + 22, F === 10 ? 17 : 21, SUN, "center", 700);
            if (tots[f] != null) text(g2, String(tots[f]), cx + cw / 2, y + 46, F === 10 ? 19 : 23, CREAM, "center", 700);
          }
        }
        text(g2, String(total(p.bw.frames, F)), x0 + w - 42, y + rowH / 2 + 1, 34, CREAM, "center", 700);
      });
    }
  };
  var bowling_default = {
    id: "bowling",
    name: "Bean Bowl",
    blurb: "Ten-pin bowling with real pin physics. Take turns, line up your shot and go for the strike.",
    min: 1,
    max: 6,
    kind: "sport",
    options: [{ id: "frames", name: "Game length", choices: ["5 frames", "10 frames"] }],
    howto: [["hold", "The arrows move you left and right"], ["swipe", "Swipe up to roll. Faster swipe, faster ball"], ["swing", "Or swing the phone like a real bowling ball"]],
    cover(g2, w, h, t) {
      g2.fillStyle = "#2a1f5e";
      g2.fillRect(0, 0, w, h);
      poly(g2, [w * 0.38, h * 0.2, w * 0.62, h * 0.2, w * 0.98, h, w * 0.02, h], "#ecc184");
      poly(g2, [w * 0.34, h * 0.2, w * 0.38, h * 0.2, w * 0.02, h, -w * 0.1, h], "#17122f");
      poly(g2, [w * 0.62, h * 0.2, w * 0.66, h * 0.2, w * 1.1, h, w * 0.98, h], "#17122f");
      const img = pinImg(), pw = w * 0.07;
      [[0, 0.34], [-0.5, 0.27], [0.5, 0.27], [-1, 0.2], [0, 0.2], [1, 0.2]].reverse().forEach((q2) => g2.drawImage(img, w / 2 + q2[0] * pw * 0.9 - pw / 2, h * q2[1] - pw * 1.2, pw, pw * 250 / 80));
      const by = h * (0.86 - t * 0.35 % 1 * 0.42), r = h * 0.1 * (0.5 + by / h * 0.7);
      circle(g2, w * 0.5 + Math.sin(t) * w * 0.02, by, r, "#FF5D73");
      circle(g2, w * 0.5 + Math.sin(t) * w * 0.02 - r * 0.3, by - r * 0.35, r * 0.26, "rgba(255,255,255,0.4)");
    },
    create: (api) => new Bowl(api)
  };

  // src/screen/games/tennis.js
  var BASE = 11.89;
  var SING = 4.115;
  var DOUB = 5.485;
  var SERV = 6.4;
  var GR = 9.8;
  var CAMY = -35.67;
  var CAMH2 = 8.7;
  var FOC2 = 3005;
  var HY2 = -170;
  var REACH_X = 1.8;
  var REACH_Y = 2.3;
  var px = (x, y) => W / 2 + x * FOC2 / (y - CAMY);
  var py = (y, z) => HY2 + (CAMH2 - (z || 0)) * FOC2 / (y - CAMY);
  var pk = (y) => FOC2 / (y - CAMY);
  var Tennis = class {
    constructor(api) {
      this.api = api;
      const hum = api.players.slice(0, 4), sides = [[], []];
      hum.forEach((p, i) => sides[i % 2].push(p));
      const need = Math.max(sides[0].length, sides[1].length, 1), bots = makeBots(need * 2 - hum.length, hum);
      let bi = 0;
      for (let s = 0; s < 2; s++) while (sides[s].length < need) sides[s].push(bots[bi++]);
      this.dbl = need > 1;
      this.halfW = this.dbl ? DOUB : SING;
      this.chars = [];
      sides.forEach((list, s) => list.forEach((p, i) => {
        const hx = this.dbl ? i ? 2.6 : -2.6 : 0, hy = s ? 11.4 : -11.4;
        this.chars.push({ p, side: s, x: hx, y: hy, hx, hy, tx: hx, ty: hy, sw: 0, cd: 0, step: 0, plan: null });
      }));
      this.skill = [{ e: 1, miss: 0.2, v: 4.2 }, { e: 0.97, miss: 0.1, v: 5 }, { e: 0.9, miss: 0.04, v: 5.8 }][api.opt && api.opt.cpu != null ? api.opt.cpu : 1];
      this.goal = [3, 5, 7][api.opt && api.opt.len != null ? api.opt.len : 1];
      this.score = [0, 0];
      this.srv = 0;
      this.t = 0;
      this.fx = new Particles(80);
      this.trail = [];
      this.ball = { x: 0, y: 0, z: 1, vx: 0, vy: 0, vz: 0, n: 0, dead: true };
      this.serveSetup();
    }
    layout(p) {
      return { l: "swing", o: { title: "Rally", verb: "Swipe up or tap to swing", aim: false, tapOk: true, hint: "Swing early to hit left, late to hit right" } };
    }
    charOf(p) {
      for (let i = 0; i < this.chars.length; i++) if (this.chars[i].p === p) return this.chars[i];
      return null;
    }
    server() {
      const order = this.chars.slice().sort((a, b) => this.chars.indexOf(a) % (this.dbl ? 2 : 1) - this.chars.indexOf(b) % (this.dbl ? 2 : 1) || a.side - b.side);
      return order[this.srv % order.length];
    }
    serveSetup() {
      this.state = "serve";
      this.st = 0;
      this.msg = "";
      this.rally = 0;
      this.last = null;
      this.chars.forEach((c) => {
        c.tx = c.hx;
        c.ty = c.hy;
        c.plan = null;
      });
      const s = this.server();
      s.tx = s.hx + (this.dbl ? 0 : 1.2);
      this.ball.dead = true;
      this.trail.length = 0;
    }
    input(p, m) {
      const c = this.charOf(p);
      if (!c) return;
      if (m.t === "s") this.swing(c, m.p, m.m ? null : Math.abs(m.w) > 0.18 ? m.w * (c.side ? -1 : 1) : null);
      else if (m.t === "b" && m.b === "a" && m.d) {
        const d = (p.in.b.r ? 1 : 0) - (p.in.b.l ? 1 : 0);
        this.swing(c, 0.64, d ? d * 0.75 : null);
      }
    }
    launch(from, tx, ty, speed, lift) {
      const b = this.ball;
      let T = 1, tries = 0;
      for (; ; ) {
        const dist = Math.sqrt((tx - b.x) * (tx - b.x) + (ty - b.y) * (ty - b.y));
        T = dist / speed;
        b.vx = (tx - b.x) / T;
        b.vy = (ty - b.y) / T;
        b.vz = (0.5 * GR * T * T - b.z) / T;
        const tn = -b.y / b.vy, zn = b.z + b.vz * tn - 0.5 * GR * tn * tn;
        if (zn > 1.12 || !lift || ++tries > 6) break;
        speed *= 0.9;
      }
      if (this.rally > 6) {
        const k = Math.min(1.5, 1 + (this.rally - 6) * 0.05);
        b.vx *= k;
        b.vy *= k;
        const T2 = T / k;
        b.vz = (0.5 * GR * T2 * T2 - b.z) / T2;
      }
      b.n = 0;
      b.dead = false;
      this.last = from;
      this.rally++;
      this.predict();
    }
    swing(c, power, dirX) {
      if (c.cd > 0 || this.state === "point") return;
      c.sw = 0.3;
      c.cd = 0.42;
      const b = this.ball, s = this.api.sfx;
      power = clamp(power, 0.2, 1);
      if (this.state === "serve") {
        if (c !== this.server() || this.st < 0.5) {
          s.swing();
          return;
        }
        b.x = c.x;
        b.y = c.y;
        b.z = 2.5;
        this.state = "rally";
        this.rally = 0;
        s.hit();
        this.api.rumble(c.p, 60);
        this.launch(c, rand(-0.6, 0.6) * this.halfW, (c.side ? -1 : 1) * rand(4.4, 6), lerp(12, 19, power), true);
        return;
      }
      const mine = b.y < 0 ? 0 : 1, ok = !b.dead && this.last && this.last.side !== c.side && mine === c.side && Math.abs(b.x - c.x) < REACH_X && Math.abs(b.y - c.y) < REACH_Y && b.z < 2.9;
      if (!ok) {
        s.swing();
        return;
      }
      const off = clamp((b.y - c.y) * (c.side ? -1 : 1) / REACH_Y, -1, 1), aim = this.halfW * 1.08, fwd = c.side ? -1 : 1;
      const tx = dirX != null ? dirX * this.halfW * 1.02 : (c.side ? 1 : -1) * off * aim, ty = fwd * (lerp(5.8, 10.6, power) + (power > 0.94 ? 1.9 : 0));
      s.hit();
      this.api.rumble(c.p, 50 + power * 60);
      this.fx.burst(px(b.x, b.y), py(b.y, b.z), 6, { color: "#fff", speed: 200, life: 0.3, size: 8, g: 0 });
      this.launch(c, tx, ty, lerp(9.5, 18.5, power), power <= 0.9);
    }
    predict() {
      const b = this.ball, q2 = { x: b.x, y: b.y, z: b.z, vx: b.vx, vy: b.vy, vz: b.vz };
      let n = 0, after = 0;
      for (let i = 0; i < 400; i++) {
        const h = 1 / 60;
        q2.vz -= GR * h;
        q2.x += q2.vx * h;
        q2.y += q2.vy * h;
        q2.z += q2.vz * h;
        if (q2.z <= 0) {
          q2.z = 0;
          q2.vz *= -0.74;
          q2.vx *= 0.62;
          q2.vy *= 0.62;
          n++;
          if (n > 1) break;
        }
        if (n === 1) {
          after += h;
          if (after > 0.34 || q2.vz < 0 && q2.z < 1.1) break;
        }
      }
      const side = 1 - this.last.side;
      let best = null;
      this.chars.forEach((c) => {
        c.tx = c.hx;
        c.ty = c.hy;
        if (c.side === side && (!best || Math.abs(c.x - q2.x) < Math.abs(best.x - q2.x))) best = c;
      });
      if (best) {
        best.tx = clamp(q2.x, -this.halfW - 2, this.halfW + 2);
        best.ty = side ? clamp(q2.y, 1.2, 13.4) : clamp(q2.y, -13.2, -1.2);
        best.plan = { off: rand(-1, 1) * this.skill.e, pow: rand(0.45, 0.88), miss: Math.random() < this.skill.miss };
      }
    }
    point(side, msg) {
      if (this.state !== "rally") return;
      this.state = "point";
      this.st = 0;
      this.score[side]++;
      this.msg = msg;
      this.won = side;
      this.ball.dead = true;
      const s = this.api.sfx;
      if (msg === "Out!" || msg === "Net!" || msg === "Short!") s.whistle();
      else s.cheer();
      this.chars.forEach((c) => {
        if (!c.p.bot) this.api.rumble(c.p, c.side === side ? 150 : 60);
      });
    }
    update(dt) {
      this.t += dt;
      this.st += dt;
      this.fx.update(dt);
      const b = this.ball, sk = this.skill;
      this.chars.forEach((c) => {
        c.cd = Math.max(0, c.cd - dt);
        c.sw = Math.max(0, c.sw - dt);
        const dx = c.tx - c.x, dy = c.ty - c.y, d = Math.sqrt(dx * dx + dy * dy), v = (c.p.bot ? sk.v : 6.4) * dt;
        if (d > 0.02) {
          const m = Math.min(d, v);
          c.x += dx / d * m;
          c.y += dy / d * m;
          c.step += dt * 14;
        }
      });
      if (this.state === "serve") {
        const c = this.server();
        b.x = c.x + (c.side ? -0.45 : 0.45);
        b.y = c.y;
        b.z = 1.3 + Math.abs(Math.sin(this.st * 3.2)) * 1.1;
        b.vx = b.vy = b.vz = 0;
        if (c.p.bot && this.st > 1.4 || (c.p.connected === false || this.st > 8) && this.st > 2.5) this.swing(c, rand(0.5, 0.8), null);
      } else {
        const steps = 2, h = dt / steps;
        for (let i = 0; i < steps; i++) {
          const y0 = b.y;
          b.vz -= GR * h;
          b.x += b.vx * h;
          b.y += b.vy * h;
          b.z += b.vz * h;
          if (!b.dead && y0 * b.y <= 0 && y0 !== b.y && b.z < 1 && Math.abs(b.x) < this.halfW + 0.9) {
            b.y = y0;
            b.vy *= -0.12;
            b.vx *= 0.3;
            b.vz = Math.min(b.vz, 0);
            this.point(1 - this.last.side, "Net!");
          }
          if (b.z <= 0) {
            b.z = 0;
            b.vz *= -0.74;
            b.vx *= 0.62;
            b.vy *= 0.62;
            b.n++;
            if (Math.abs(b.vz) > 1) this.api.sfx.bounce();
            if (!b.dead) {
              const side = b.y < 0 ? 0 : 1;
              if (b.n === 1) {
                if (side === this.last.side) this.point(1 - this.last.side, "Short!");
                else if (Math.abs(b.x) > this.halfW + 0.06 || Math.abs(b.y) > BASE + 0.06) this.point(1 - this.last.side, "Out!");
              } else this.point(this.last.side, this.rally <= 1 ? "Ace!" : "Point!");
            }
            if (Math.abs(b.vz) < 0.8) b.vz = 0;
          }
        }
        this.trail.push(b.x, b.y, b.z);
        if (this.trail.length > 24) this.trail.splice(0, 3);
        if (this.state === "rally") this.chars.forEach((c) => {
          if (!(c.p.bot || c.p.connected === false) || !c.plan || !this.last || this.last.side === c.side || c.plan.miss) return;
          const mine = b.y < 0 ? 0 : 1;
          if (mine !== c.side || Math.abs(b.x - c.x) > REACH_X || Math.abs(b.y - c.y) > REACH_Y || b.z > 2.8 || b.n < 1) return;
          if ((b.y - c.y) * (c.side ? -1 : 1) / REACH_Y <= c.plan.off) {
            const pl = c.plan;
            c.plan = null;
            this.swing(c, pl.pow, null);
          }
        });
        if (this.state === "point" && this.st > 2.1) {
          if (this.score[this.won] >= this.goal) {
            const w = this.won, sc2 = this.score;
            this.state = "over";
            this.api.end(this.chars.slice().sort((a, c) => (a.side === w ? 0 : 1) - (c.side === w ? 0 : 1)).map((c) => ({ p: c.p, label: c.side === w ? "Won " + sc2[w] + " to " + sc2[1 - w] : "Lost " + sc2[1 - w] + " to " + sc2[w] })), "Rally results");
            return;
          }
          this.srv++;
          this.serveSetup();
        }
      }
    }
    bean(g2, c) {
      const k = pk(c.y), x = px(c.x, c.y), y = py(c.y, 0), s = 1.55 * k, col = pcolor(c.p), far = c.side === 1, b = this.ball;
      const hot = this.state === "rally" && !b.dead && this.last && this.last.side !== c.side && (b.y < 0 ? 0 : 1) === c.side && Math.abs(b.x - c.x) < REACH_X && Math.abs(b.y - c.y) < REACH_Y;
      if (hot && !c.p.bot) {
        g2.strokeStyle = SUN;
        g2.lineWidth = Math.max(3, s * 0.05);
        g2.beginPath();
        g2.ellipse(x, y, s * 0.62, s * 0.2, 0, 0, TAU);
        g2.stroke();
      }
      const sd = far ? -1 : 1, pr = c.sw > 0 ? 1 - c.sw / 0.3 : -1, a = pr < 0 ? -0.9 : -2.4 + pr * 3.3, hx = x + sd * s * 0.36, hy = y - s * 0.5, len = s * 0.62;
      const ex = hx + Math.cos(a) * len * sd, ey = hy + Math.sin(a) * len;
      drawBean(g2, x, y, s, col, c.p.face, { back: !far, step: c.step, mood: this.state === "point" ? c.side === this.won ? "happy" : "sad" : void 0 });
      line(g2, hx, hy, hx + Math.cos(a) * len * 0.55 * sd, hy + Math.sin(a) * len * 0.55, "#3a3760", Math.max(3, s * 0.05));
      g2.save();
      g2.translate(ex, ey);
      g2.rotate(Math.atan2(Math.sin(a), Math.cos(a) * sd));
      g2.fillStyle = "rgba(255,255,255,0.35)";
      g2.strokeStyle = shade(col, 0.25);
      g2.lineWidth = Math.max(3, s * 0.045);
      g2.beginPath();
      g2.ellipse(-len * 0.12, 0, len * 0.33, len * 0.24, 0, 0, TAU);
      g2.fill();
      g2.stroke();
      g2.restore();
      if (!c.p.bot) {
        const fs = clamp(s * 0.2, 20, 30);
        outlineText(g2, c.p.name, x, y - s - fs * 0.9, fs, col, INK, fs * 0.28, "center", 700);
      }
    }
    drawBall(g2) {
      const b = this.ball, k = pk(b.y), r = Math.max(8, 0.16 * k);
      for (let i = 0; i < this.trail.length; i += 3) {
        const ty = this.trail[i + 1];
        circle(g2, px(this.trail[i], ty), py(ty, this.trail[i + 2]), r * (0.3 + 0.6 * i / this.trail.length), "rgba(220,255,90," + (0.05 + 0.3 * i / this.trail.length).toFixed(2) + ")");
      }
      oval(g2, px(b.x, b.y), py(b.y, 0), r * 1.1, r * 0.4, "rgba(0,0,0,0.3)");
      circle(g2, px(b.x, b.y), py(b.y, b.z), r + 2, INK);
      circle(g2, px(b.x, b.y), py(b.y, b.z), r, "#dcff5a");
    }
    draw(g2) {
      const hw = this.halfW, b = this.ball;
      g2.drawImage(sprite("tennis-court" + (this.dbl ? 2 : 1), W, H, (c) => {
        const rnd = mulberry(42), sy = py(BASE + 6.5, 0), rows = Math.ceil(sy / 34);
        for (let r = 0; r < rows; r++) {
          const y = sy - (rows - r) * 34;
          c.fillStyle = r % 2 ? "#2e236c" : "#352a7a";
          c.fillRect(0, y, W, 36);
          for (let x = 12; x < W; x += 30) {
            c.fillStyle = ["#FF5D73", "#45C4F9", "#FFD23F", "#2EE6A6", "#FFF7E6", "#B388FF"][Math.floor(rnd() * 6)];
            c.beginPath();
            c.arc(x + rnd() * 10, y + 16, 10, 0, TAU);
            c.fill();
          }
        }
        c.fillStyle = "rgba(12,10,34,0.35)";
        c.fillRect(0, 0, W, sy);
        c.fillStyle = "#17153B";
        c.fillRect(0, sy - 14, W, 30);
        c.fillStyle = "#2f9e62";
        c.fillRect(0, sy, W, H - sy);
        const quad2 = (x0, x1, y0, y1, col) => {
          c.fillStyle = col;
          c.beginPath();
          c.moveTo(px(x0, y0), py(y0));
          c.lineTo(px(x1, y0), py(y0));
          c.lineTo(px(x1, y1), py(y1));
          c.lineTo(px(x0, y1), py(y1));
          c.fill();
        };
        quad2(-hw - 3.2, hw + 3.2, -BASE - 5.2, BASE + 5.5, "#38b06e");
        quad2(-hw, hw, -BASE, BASE, "#2b78d6");
        const ln = (x0, y0, x1, y1) => {
          c.strokeStyle = "#ffffff";
          c.lineCap = "butt";
          c.beginPath();
          const steps = 12;
          for (let i = 0; i < steps; i++) {
            const ya = y0 + (y1 - y0) * i / steps, yb = y0 + (y1 - y0) * (i + 1) / steps, xa = x0 + (x1 - x0) * i / steps, xb = x0 + (x1 - x0) * (i + 1) / steps;
            c.lineWidth = Math.max(2.5, 0.09 * pk((ya + yb) / 2));
            c.beginPath();
            c.moveTo(px(xa, ya), py(ya));
            c.lineTo(px(xb, yb), py(yb));
            c.stroke();
          }
        };
        ln(-hw, -BASE, hw, -BASE);
        ln(-hw, BASE, hw, BASE);
        ln(-hw, -BASE, -hw, BASE);
        ln(hw, -BASE, hw, BASE);
        ln(-SING, -SERV, SING, -SERV);
        ln(-SING, SERV, SING, SERV);
        ln(0, -SERV, 0, SERV);
        if (this.dbl) {
          ln(-SING, -BASE, -SING, BASE);
          ln(SING, -BASE, SING, BASE);
        }
      }), 0, 0, W, H);
      const far = this.chars.filter((c) => c.side === 1).sort((a, c) => c.y - a.y), near = this.chars.filter((c) => c.side === 0).sort((a, c) => c.y - a.y);
      far.forEach((c) => this.bean(g2, c));
      if (b.y > 0) this.drawBall(g2);
      const nk = pk(0), nx = (hw + 0.9) * nk, ny = py(0, 0), nh = 1 * nk;
      g2.fillStyle = "rgba(255,255,255,0.16)";
      g2.fillRect(W / 2 - nx, ny - nh, nx * 2, nh);
      g2.strokeStyle = "rgba(255,255,255,0.25)";
      g2.lineWidth = 2;
      g2.beginPath();
      for (let i = 1; i < 4; i++) {
        g2.moveTo(W / 2 - nx, ny - nh * i / 4);
        g2.lineTo(W / 2 + nx, ny - nh * i / 4);
      }
      for (let x = -nx; x <= nx; x += nk * 0.35) {
        g2.moveTo(W / 2 + x, ny - nh);
        g2.lineTo(W / 2 + x, ny);
      }
      g2.stroke();
      g2.fillStyle = "#fff";
      g2.fillRect(W / 2 - nx, ny - nh - 4, nx * 2, 8);
      fillRR(g2, W / 2 - nx - 6, ny - nh - 10, 12, nh + 12, 4, "#17153B");
      fillRR(g2, W / 2 + nx - 6, ny - nh - 10, 12, nh + 12, 4, "#17153B");
      if (b.y <= 0) this.drawBall(g2);
      near.forEach((c) => this.bean(g2, c));
      this.fx.draw(g2);
      fillRR(g2, W / 2 - 330, 22, 660, 96, 34, "rgba(12,10,34,0.85)");
      [0, 1].forEach((s) => {
        const list = this.chars.filter((c) => c.side === s), sd = s ? 1 : -1;
        list.forEach((c, i) => beanBadge(g2, W / 2 + sd * (270 - i * 46), 56, 24, c.p));
        textFit(g2, list.map((c) => c.p.name).join(" + "), W / 2 + sd * 190, 96, 250, 20, rgba(CREAM, 0.75), "center", 500);
        text(g2, String(this.score[s]), W / 2 + sd * 80, 60, 66, CREAM, "center", 700);
      });
      text(g2, "to " + this.goal, W / 2, 62, 24, rgba(CREAM, 0.55), "center", 500);
      if (this.state === "point") outlineText(g2, this.msg, W / 2, 300, 150, this.msg === "Point!" || this.msg === "Ace!" ? SUN : CREAM, INK, 22, "center", 700);
      else if (this.state === "serve") {
        const c = this.server();
        fillRR(g2, W / 2 - 330, 968, 660, 72, 36, "rgba(12,10,34,0.8)");
        beanBadge(g2, W / 2 - 286, 1004, 26, c.p);
        textFit(g2, c.p.bot ? c.p.name + " is serving" : c.p.local ? c.p.name + ": press OK to serve" : c.p.name + ": swing to serve", W / 2 + 24, 1006, 540, 30, CREAM, "center", 700);
      }
    }
  };
  var tennis_default = {
    id: "tennis",
    name: "Rally",
    blurb: "Tennis where your bean runs to the ball by itself. You bring the timing. Singles or doubles.",
    min: 1,
    max: 4,
    kind: "sport",
    onDrop: "continue",
    options: [{ id: "len", name: "Play to", choices: ["3 points", "5 points", "7 points"], def: 1 }, { id: "cpu", name: "Computer players", choices: ["Easy", "Normal", "Sharp"], def: 1 }],
    howto: [["swing", "Swing the phone, swipe up or tap when the ball reaches you"], ["hold", "Early swings go left, late swings go right"], ["swipe", "Harder swings fly faster, and too hard goes long"]],
    cover(g2, w, h, t) {
      g2.fillStyle = "#38b06e";
      g2.fillRect(0, 0, w, h);
      poly(g2, [w * 0.3, h * 0.12, w * 0.7, h * 0.12, w * 0.95, h, w * 0.05, h], "#2b78d6");
      g2.strokeStyle = "#fff";
      g2.lineWidth = Math.max(2, h * 0.012);
      g2.beginPath();
      g2.moveTo(w * 0.3, h * 0.12);
      g2.lineTo(w * 0.05, h);
      g2.moveTo(w * 0.7, h * 0.12);
      g2.lineTo(w * 0.95, h);
      g2.moveTo(w * 0.5, h * 0.3);
      g2.lineTo(w * 0.5, h * 0.75);
      g2.stroke();
      g2.fillStyle = "rgba(255,255,255,0.25)";
      g2.fillRect(w * 0.12, h * 0.4, w * 0.76, h * 0.1);
      g2.fillStyle = "#fff";
      g2.fillRect(w * 0.12, h * 0.39, w * 0.76, h * 0.02);
      const a = t * 0.7 % 1, bx = w * (0.3 + a * 0.4), by = h * (0.62 - Math.sin(a * Math.PI) * 0.4);
      circle(g2, bx, by, h * 0.05, INK);
      circle(g2, bx, by, h * 0.04, "#dcff5a");
      drawBean(g2, w * 0.26, h * 0.98, h * 0.42, "#FFD23F", 1, { back: true });
      drawBean(g2, w * 0.7, h * 0.3, h * 0.2, "#FF5D73", 2, {});
    },
    create: (api) => new Tennis(api)
  };

  // src/screen/games/golf.js
  var FOC3 = 1250;
  var HY3 = 330;
  var GR2 = 9.8;
  var LOFT = 0.56;
  var GREEN = 13;
  var HOLES = [
    { d: 95, name: "Short and Sweet", pond: null, sand: [[-12, 90, 6, 4], [12, 101, 5, 4]] },
    { d: 135, name: "Over the Water", pond: [0, 103, 22, 9], sand: [[14, 139, 5, 4]] },
    { d: 165, name: "The Long One", pond: [-24, 150, 9, 8], sand: [[11, 158, 6, 4], [-8, 174, 5, 4]] }
  ];
  var inE = (x, y, e) => {
    const a = (x - e[0]) / e[2], b = (y - e[1]) / e[3];
    return a * a + b * b < 1;
  };
  var treeImg = (v) => sprite("golf-tree" + v, 200, 280, (c) => {
    fillRR(c, 88, 180, 24, 96, 6, "#7a4a25");
    const cs = v ? ["#1f8a4c", "#27a35b", "#35b86c"] : ["#2a7a3f", "#34934d", "#45ab5f"];
    circle(c, 100, 150, 78, cs[0]);
    circle(c, 70, 110, 60, cs[1]);
    circle(c, 128, 96, 58, cs[1]);
    circle(c, 100, 66, 54, cs[2]);
  });
  var Golf = class {
    constructor(api) {
      this.api = api;
      this.humans = api.players;
      this.all = this.humans.concat(makeBots(this.humans.length < 2 ? 1 : 0, this.humans));
      this.all.forEach((p) => {
        p.gf = [];
      });
      this.round = 0;
      this.turn = 0;
      this.t = 0;
      this.fx = new Particles(160);
      this.cam = { x: 0, y: -9, z: 3.2 };
      this.sx = 0;
      this.sy = 0;
      this.sk = 0;
      this.live = false;
      const rnd = mulberry(7);
      this.trees = [];
      for (let y = 6; y < 230; y += 7) for (let sd = -1; sd <= 1; sd += 2) this.trees.push({ x: sd * (24 + rnd() * 26), y: y + rnd() * 5, v: rnd() < 0.5 ? 1 : 0, s: 7 + rnd() * 5 });
      this.trees.sort((a, b) => b.y - a.y);
      this.setHole();
    }
    setHole() {
      this.hole = HOLES[this.round];
      const s = rand(0.5, 6), a = rand(TAU);
      this.wind = { x: Math.cos(a) * s, y: Math.sin(a) * s, s, a };
      this.rest = [];
      this.turn = 0;
      this.begin();
    }
    cur() {
      return this.all[(this.turn + this.round) % this.all.length];
    }
    begin() {
      this.state = "aim";
      this.st = 0;
      this.aim = 0;
      this.ball = null;
      this.meter = -1;
      this.msg = "";
      this.sub = "";
      this.swingT = 0;
      if (this.live) this.api.layout();
    }
    start() {
      this.live = true;
      this.api.layout();
    }
    layout(p) {
      const c = this.cur();
      if (p === c && this.state === "aim") return { l: "swing", o: { title: "Pin Seeker", verb: "Swipe up to swing", hint: "The arrows aim left and right" } };
      return { l: "wait", o: { title: "Pin Seeker", sub: p === c ? "Watch it fly" : c.name + " is up" } };
    }
    input(p, m) {
      if (p !== this.cur() || this.state !== "aim" || this.st < 0.5) return;
      if (m.t === "s") this.hit(m.p, m.w || 0);
      else if (m.t === "b" && m.b === "a" && m.d) {
        if (this.meter < 0) this.meter = 0;
        else this.hit(0.15 + 0.85 * Math.abs(Math.sin(this.meter * 1.9)), rand(-0.08, 0.08));
      }
    }
    hit(power, w) {
      const v = 18 + clamp(power, 0.15, 1) * 30, a = this.aim + w * 0.12, p = this.cur();
      this.ball = { x: 0, y: 0, z: 0.05, vx: Math.sin(a) * Math.cos(LOFT) * v, vy: Math.cos(a) * Math.cos(LOFT) * v, vz: Math.sin(LOFT) * v, curve: w * 1.4, roll: false, done: false, carry: 0, water: false, holed: false, trail: [] };
      this.power = power;
      this.state = "fly";
      this.st = 0;
      this.swingT = 0.35;
      this.api.sfx.swing();
      this.api.sfx.hit();
      this.api.rumble(p, 80);
      if (this.live) this.api.layout(p);
    }
    surface(x, y) {
      const h = this.hole;
      if (h.pond && inE(x, y, h.pond)) return "water";
      for (let i = 0; i < h.sand.length; i++) if (inE(x, y, h.sand[i])) return "sand";
      if (x * x + (y - h.d) * (y - h.d) < GREEN * GREEN) return "green";
      return Math.abs(x) < 15 && y > -4 && y < h.d + 22 ? "fair" : "rough";
    }
    update(dt) {
      this.t += dt;
      this.st += dt;
      this.fx.update(dt);
      this.swingT = Math.max(0, this.swingT - dt);
      const p = this.cur(), cam = this.cam, s = this.api.sfx, h = this.hole;
      if (this.state === "aim") {
        this.aim = clamp(this.aim + ((p.in.b.r ? 1 : 0) - (p.in.b.l ? 1 : 0)) * 0.16 * dt, -0.22, 0.22);
        if (this.meter >= 0) this.meter += dt;
        if (p.bot) {
          if (this.st > 1.7) {
            this.aim = clamp(-this.wind.x * 0.012, -0.1, 0.1);
            this.hit(clamp((Math.sqrt((h.d - 7 - this.wind.y * 2.2) / 0.0917) - 18) / 30 * rand(0.94, 1.06), 0.2, 1), rand(-0.12, 0.12));
          }
        } else if (p.connected === false && this.st > 3 || this.st > 35) this.hit(rand(0.4, 0.7), rand(-0.1, 0.1));
        cam.x += (0 - cam.x) * Math.min(1, dt * 4);
        cam.y += (-9 - cam.y) * Math.min(1, dt * 4);
        cam.z += (3.2 - cam.z) * Math.min(1, dt * 4);
      } else if (this.state === "fly") {
        const b = this.ball, n = 4, hh = dt / n;
        for (let i = 0; i < n && !b.done; i++) {
          if (!b.roll) {
            b.vx += (this.wind.x * 0.12 + b.curve) * hh;
            b.vy += this.wind.y * 0.12 * hh;
            b.vz -= GR2 * hh;
            b.x += b.vx * hh;
            b.y += b.vy * hh;
            b.z += b.vz * hh;
            if (b.z <= 0 && b.vz < 0) {
              b.z = 0;
              const sf = this.surface(b.x, b.y);
              if (!b.carry) b.carry = Math.sqrt(b.x * b.x + b.y * b.y);
              if (sf === "water") {
                b.water = true;
                b.done = true;
                s.splash();
                this.P(b.x, b.y, 0);
                this.fx.burst(this.sx, this.sy, 26, { color: "#bfe9ff", speed: 380, life: 0.8, size: 12, g: 900, a0: -Math.PI, spread: Math.PI });
              } else if (sf === "sand") {
                b.done = true;
                s.thud();
              } else if (Math.abs(b.vz) > 3.2) {
                b.vz *= -0.33;
                b.vx *= 0.55;
                b.vy *= 0.55;
                b.curve = 0;
                s.bounce();
              } else {
                b.vz = 0;
                b.roll = true;
                b.curve = 0;
              }
            }
          } else {
            const sf = this.surface(b.x, b.y), f = sf === "green" ? 2.4 : sf === "fair" ? 6 : sf === "sand" ? 40 : 11, sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
            if (sf === "water") {
              b.water = true;
              b.done = true;
              s.splash();
              break;
            }
            const ns = Math.max(0, sp - f * hh);
            if (sp > 0) {
              b.vx *= ns / sp;
              b.vy *= ns / sp;
            }
            b.x += b.vx * hh;
            b.y += b.vy * hh;
            const dx = b.x, dy = b.y - h.d;
            if (dx * dx + dy * dy < 0.2 && ns < 7) {
              b.holed = true;
              b.done = true;
              b.x = 0;
              b.y = h.d;
            } else if (ns < 0.15) b.done = true;
          }
        }
        b.trail.push(b.x, b.y, b.z);
        if (b.trail.length > 90) b.trail.splice(0, 3);
        const ty = b.done || b.roll ? Math.min(b.y, h.d) - 13 : Math.min(b.y - 15, h.d - 20);
        cam.x += (b.x * 0.85 - cam.x) * Math.min(1, dt * 3);
        cam.y += (Math.max(-9, ty) - cam.y) * Math.min(1, dt * 3);
        cam.z += (3.2 + b.z * 0.3 - cam.z) * Math.min(1, dt * 3);
        if (b.done) {
          const d = b.water ? 35 : Math.min(60, Math.sqrt(b.x * b.x + (b.y - h.d) * (b.y - h.d)));
          p.gf[this.round] = { d: b.holed ? 0 : d, water: b.water, holed: b.holed };
          this.state = "rest";
          this.st = 0;
          if (!b.water) this.rest.push({ x: b.x, y: b.y, p });
          this.sub = "Power " + Math.round(this.power * 100) + "%, carried " + Math.round(b.carry) + " m";
          if (b.holed) {
            this.msg = "Hole in one!";
            s.win();
            s.cheer();
            this.fx.burst(W / 2, 400, 90, { colors: CONFETTI, speed: 900, life: 2, size: 18, g: 800 });
            this.api.rumble(p, 600);
          } else if (b.water) {
            this.msg = "In the water. Counts as 35 m";
            s.lose();
          } else {
            this.msg = d.toFixed(1) + " m from the pin";
            if (d < 5) s.cheer();
            else s.ok();
          }
        }
      } else if (this.state === "rest" && this.st > 3) {
        this.turn++;
        if (this.turn >= this.all.length) {
          this.round++;
          if (this.round >= HOLES.length) {
            this.state = "over";
            const tot = (q2) => q2.gf.reduce((a, r) => a + r.d, 0);
            this.api.end(this.all.slice().sort((a, b) => tot(a) - tot(b)).map((q2) => ({ p: q2, label: tot(q2).toFixed(1) + " m in total" })), "Pin Seeker results");
            return;
          }
          this.setHole();
        } else this.begin();
      }
    }
    P(x, y, z) {
      const d = y - this.cam.y;
      if (d < 1) return false;
      const k = FOC3 / d;
      this.sx = W / 2 + (x - this.cam.x) * k;
      this.sy = HY3 + (this.cam.z - (z || 0)) * k;
      this.sk = k;
      return true;
    }
    ell(g2, e, color) {
      const d = e[1] - this.cam.y;
      if (d - e[3] < 2) return;
      const top = HY3 + this.cam.z * FOC3 / (d + e[3]), bot = HY3 + this.cam.z * FOC3 / (d - e[3]);
      g2.fillStyle = color;
      g2.beginPath();
      g2.ellipse(W / 2 + (e[0] - this.cam.x) * FOC3 / d, (top + bot) / 2, e[2] * FOC3 / d, (bot - top) / 2, 0, 0, TAU);
      g2.fill();
    }
    quad(g2, x0, x1, y0, y1, color) {
      y0 = Math.max(y0, this.cam.y + 1.5);
      if (y1 <= y0) return;
      this.P(x0, y0);
      const ax = this.sx, ay = this.sy;
      this.P(x1, y0);
      const bx = this.sx;
      this.P(x1, y1);
      const cx = this.sx, cy = this.sy;
      this.P(x0, y1);
      poly(g2, [ax, ay, bx, ay, cx, cy, this.sx, cy], color);
    }
    draw(g2) {
      const h = this.hole, p = this.cur(), col = pcolor(p), t = this.t, cam = this.cam, b = this.ball;
      g2.drawImage(sprite("golf-sky", 8, 128, (c, w, hh) => {
        c.fillStyle = vgrad(c, 0, hh, [0, "#2a8cf0", 1, "#c9ecff"]);
        c.fillRect(0, 0, w, hh);
      }), 0, 0, W, HY3 + 2);
      const hills = sprite("golf-hills", 1024, 120, (c, w, hh) => {
        const wave = (base, amp, k, col2, ph) => {
          c.fillStyle = col2;
          c.beginPath();
          c.moveTo(0, hh);
          for (let x = 0; x <= w; x += 8) c.lineTo(x, base - amp * (0.5 + 0.5 * Math.sin(x / w * TAU * k + ph)) - amp * 0.3 * Math.sin(x / w * TAU * k * 3 + ph));
          c.lineTo(w, hh);
          c.fill();
        };
        wave(90, 60, 2, "#6fbf8f", 0.4);
        wave(104, 40, 3, "#4fa873", 2);
        wave(116, 22, 5, "#3d9160", 4);
      });
      const hw = 1500, ox2 = -(cam.x * 6 % hw + hw) % hw;
      for (let x = ox2; x < W; x += hw) g2.drawImage(hills, x, HY3 - 170, hw + 1, 176);
      g2.fillStyle = "#3f9a57";
      g2.fillRect(0, HY3, W, H - HY3);
      for (let y = -4; y < h.d + 22; y += 9) this.quad(g2, -15, 15, y, Math.min(h.d + 22, y + 9), Math.floor(y / 9) % 2 ? "#58b96b" : "#4fae62");
      this.quad(g2, -4, 4, -3.5, 2.5, "#69c97a");
      if (h.pond) {
        this.ell(g2, [h.pond[0], h.pond[1], h.pond[2] + 1, h.pond[3] + 0.8], "#2f7a4a");
        this.ell(g2, h.pond, "#2f8fe0");
        this.ell(g2, [h.pond[0] - h.pond[2] * 0.2, h.pond[1] + h.pond[3] * 0.2, h.pond[2] * 0.5, h.pond[3] * 0.3], "rgba(255,255,255,0.18)");
      }
      this.ell(g2, [0, h.d, GREEN + 1.2, GREEN + 1.2], "#55b568");
      this.ell(g2, [0, h.d, GREEN, GREEN], "#7fdc86");
      this.ell(g2, [0, h.d, 5, 5], "rgba(255,255,255,0.1)");
      h.sand.forEach((e) => {
        this.ell(g2, [e[0], e[1], e[2] + 0.6, e[3] + 0.5], "#d9c184");
        this.ell(g2, e, "#f3e2a8");
      });
      const tree = (tr) => {
        if (!this.P(tr.x, tr.y) || this.sk * tr.s < 5) return;
        const w = tr.s * this.sk * 0.72, hh2 = tr.s * this.sk;
        if (this.sx + w < 0 || this.sx - w > W) return;
        g2.drawImage(treeImg(tr.v), this.sx - w / 2, this.sy - hh2, w, hh2);
      };
      let ti = 0;
      for (; ti < this.trees.length && this.trees[ti].y > h.d; ti++) tree(this.trees[ti]);
      if (this.P(0, h.d)) {
        const k = this.sk, x = this.sx, y = this.sy;
        oval(g2, x, y, Math.max(2, 0.16 * k), Math.max(1, 0.16 * k * cam.z / (h.d - cam.y)), "#17153B");
        line(g2, x, y, x, y - 2.6 * k, "#f4f4f4", Math.max(2, 0.06 * k), "butt");
        const fw = 1.3 * k, wv = Math.sin(t * 5) * 0.12 * k;
        poly(g2, [x, y - 2.6 * k, x + fw, y - 2.2 * k + wv, x, y - 1.8 * k], "#FF5D73");
      }
      this.rest.forEach((r) => {
        if (!(r.p === p && this.state === "rest") && this.P(r.x, r.y)) {
          const rr2 = Math.max(3, 0.12 * this.sk);
          circle(g2, this.sx, this.sy - rr2 * 0.6, rr2 + 1.5, INK);
          circle(g2, this.sx, this.sy - rr2 * 0.6, rr2, pcolor(r.p));
        }
      });
      for (; ti < this.trees.length; ti++) tree(this.trees[ti]);
      if (this.state === "aim") {
        if (!p.bot) {
          g2.strokeStyle = rgba(col, 0.8);
          g2.lineWidth = 7;
          g2.lineCap = "round";
          g2.beginPath();
          for (let i = 1; i < 14; i++) {
            const d0 = i * 3.2;
            if (this.P(Math.sin(this.aim) * d0, Math.cos(this.aim) * d0)) {
              const x = this.sx, y = this.sy;
              this.P(Math.sin(this.aim) * (d0 + 1.5), Math.cos(this.aim) * (d0 + 1.5));
              g2.moveTo(x, y);
              g2.lineTo(this.sx, this.sy);
            }
          }
          g2.stroke();
        }
      }
      if (cam.y < -3 && this.P(0, 0)) {
        const k = this.sk, x = this.sx, y = this.sy, pr = this.swingT > 0 ? 1 - this.swingT / 0.35 : -1, a = pr < 0 ? 2 + Math.sin(t * 2) * 0.05 : 2 - pr * 4.6, bx = x - 0.75 * k, hx = bx + 0.3 * k, hy = y - 0.62 * k, len = 1.05 * k;
        if (this.state === "aim") {
          circle(g2, x, y - 0.05 * k, 0.07 * k, "#fff");
        }
        drawBean(g2, bx, y + 0.05 * k, 1.25 * k, col, p.face, { back: true, squash: pr >= 0 ? 0.08 : 0 });
        line(g2, hx, hy, hx + Math.cos(a) * len, hy + Math.sin(a) * len, "#d7dbe6", Math.max(3, 0.05 * k));
        circle(g2, hx + Math.cos(a) * len, hy + Math.sin(a) * len, 0.09 * k, "#8b93a7");
      }
      if (b && (this.state === "fly" || this.state === "rest") && !b.water) {
        g2.strokeStyle = "rgba(255,255,255,0.55)";
        g2.lineWidth = 3;
        g2.beginPath();
        let on2 = false;
        for (let i = 0; i < b.trail.length; i += 3) {
          if (this.P(b.trail[i], b.trail[i + 1], b.trail[i + 2])) {
            if (on2) g2.lineTo(this.sx, this.sy);
            else {
              g2.moveTo(this.sx, this.sy);
              on2 = true;
            }
          }
        }
        g2.stroke();
        if (this.P(b.x, b.y, 0)) {
          const r = Math.max(6, 0.2 * this.sk);
          oval(g2, this.sx, this.sy, r, r * 0.4, "rgba(0,0,0,0.3)");
          this.P(b.x, b.y, b.z);
          circle(g2, this.sx, this.sy - r * 0.6, r + 2, INK);
          circle(g2, this.sx, this.sy - r * 0.6, r, "#ffffff");
        }
      }
      this.fx.draw(g2);
      fillRR(g2, 36, 30, 470, 150, 32, "rgba(12,10,34,0.82)");
      text(g2, "Hole " + (this.round + 1) + " of " + HOLES.length, 66, 66, 26, rgba(CREAM, 0.7), "left", 700);
      textFit(g2, h.name, 66, 106, 300, 38, CREAM, "left", 700);
      text(g2, "Pin at " + h.d + " m", 66, 150, 30, SUN, "left", 700);
      const wx = 430, wy = 106;
      circle(g2, wx, wy, 52, "rgba(255,255,255,0.1)");
      g2.save();
      g2.translate(wx, wy);
      g2.rotate(Math.atan2(-this.wind.y, this.wind.x));
      const al = 14 + this.wind.s * 5;
      poly(g2, [-al, -7, al - 14, -7, al - 14, -18, al + 8, 0, al - 14, 18, al - 14, 7, -al, 7], "#45C4F9");
      g2.restore();
      text(g2, "Wind " + this.wind.s.toFixed(0), wx, wy + 62, 20, rgba(CREAM, 0.8), "center", 700);
      const bw2 = 430, bx0 = W - bw2 - 36;
      fillRR(g2, bx0, 30, bw2, 58 + this.all.length * 54, 30, "rgba(12,10,34,0.82)");
      text(g2, "Distance from the pin", bx0 + bw2 / 2, 60, 22, rgba(CREAM, 0.6), "center", 700);
      this.all.forEach((q2, i) => {
        const y = 108 + i * 54, r = q2.gf[this.round], tot = q2.gf.reduce((a, rr2) => a + rr2.d, 0);
        if (q2 === p && this.state !== "over") fillRR(g2, bx0 + 10, y - 24, bw2 - 20, 48, 24, rgba(pcolor(q2), 0.3));
        beanBadge(g2, bx0 + 44, y, 21, q2);
        textFit(g2, q2.name, bx0 + 76, y + 1, 150, 26, CREAM, "left", 700);
        text(g2, r ? r.holed ? "In!" : r.water ? "Water" : r.d.toFixed(1) + " m" : "", bx0 + 300, y + 1, 24, SUN, "right", 700);
        text(g2, q2.gf.length ? tot.toFixed(1) : "", bx0 + bw2 - 28, y + 1, 26, CREAM, "right", 700);
      });
      if (this.state === "rest") {
        outlineText(g2, this.msg, W / 2, 850, this.ball.holed ? 150 : 96, this.ball.holed ? SUN : CREAM, INK, 18, "center", 700);
        outlineText(g2, this.sub, W / 2, 940, 36, CREAM, INK, 8, "center", 700);
      } else if (this.state === "aim") {
        fillRR(g2, W / 2 - 380, 960, 760, 76, 38, "rgba(12,10,34,0.8)");
        beanBadge(g2, W / 2 - 336, 998, 28, p);
        textFit(g2, p.bot ? p.name + " is lining up" : p.local ? this.meter < 0 ? "Arrows aim. Press OK to start your swing." : "Press OK again to hit" : p.name + ": a full swing flies about 200 m", W / 2 + 24, 1e3, 640, 30, CREAM, "center", 700);
        if (this.meter >= 0) {
          const v = Math.abs(Math.sin(this.meter * 1.9));
          fillRR(g2, W / 2 - 300, 900, 600, 34, 17, "rgba(12,10,34,0.8)");
          fillRR(g2, W / 2 - 294, 906, 588 * v, 22, 11, SUN);
          const need = clamp((Math.sqrt((h.d - 7) / 0.0917) - 18) / 30, 0, 1);
          fillRR(g2, W / 2 - 294 + 588 * ((need - 0.15) / 0.85) - 3, 898, 6, 38, 3, "#fff");
        }
      }
    }
  };
  var golf_default = {
    id: "golf",
    name: "Pin Seeker",
    blurb: "Three holes, one shot each. Land closest to the pin, mind the wind, and stay out of the water.",
    min: 1,
    max: 6,
    kind: "sport",
    howto: [["hold", "The arrows aim left and right"], ["swipe", "Swipe up to swing. A faster swipe flies farther"], ["swing", "Or swing the phone like a club"]],
    cover(g2, w, h, t) {
      g2.fillStyle = "#7fd0ff";
      g2.fillRect(0, 0, w, h * 0.45);
      g2.fillStyle = "#4fae62";
      g2.fillRect(0, h * 0.45, w, h * 0.55);
      oval(g2, w * 0.62, h * 0.62, w * 0.3, h * 0.13, "#7fdc86");
      oval(g2, w * 0.25, h * 0.8, w * 0.16, h * 0.07, "#f3e2a8");
      line(g2, w * 0.66, h * 0.62, w * 0.66, h * 0.2, "#fff", Math.max(2, h * 0.012), "butt");
      poly(g2, [w * 0.66, h * 0.2, w * 0.8, h * 0.27 + Math.sin(t * 5) * h * 0.01, w * 0.66, h * 0.34], "#FF5D73");
      oval(g2, w * 0.66, h * 0.62, h * 0.03, h * 0.012, "#17153B");
      const a = t * 0.45 % 1, bx = w * (0.15 + a * 0.5), by = h * (0.75 - Math.sin(a * Math.PI) * 0.6 - a * 0.12);
      circle(g2, bx, by, h * 0.035, INK);
      circle(g2, bx, by, h * 0.027, "#fff");
    },
    create: (api) => new Golf(api)
  };

  // src/screen/games/boxing.js
  var DUR = { l: { w: 0.1, a: 0.2, e: 0.38 }, r: { w: 0.2, a: 0.32, e: 0.6 } };
  var DMG = { l: 4.5, r: 9 };
  var COST = { l: 10, r: 18 };
  var ROUND = 45;
  var S = 400;
  var FY = 850;
  var Boxing = class {
    constructor(api) {
      this.api = api;
      const hum = api.players.slice(0, 2), list = hum.concat(makeBots(2 - hum.length, hum));
      const lv = api.opt && api.opt.cpu != null ? api.opt.cpu : 1;
      this.react = [0.3, 0.55, 0.78][lv];
      this.aggr = [0.7, 1, 1.35][lv];
      this.need = api.opt && api.opt.len ? 1 : 2;
      this.f = list.map((p, i) => ({ p, i, dir: i ? -1 : 1, x: W / 2 + (i ? 250 : -250), wins: 0 }));
      this.fx = new Particles(120);
      this.pops = [];
      this.t = 0;
      this.round = 0;
      this.newRound();
    }
    newRound() {
      this.round++;
      this.state = "ready";
      this.st = 0;
      this.time = ROUND;
      this.f.forEach((f) => Object.assign(f, { hp: 100, guard: 100, stam: 100, act: null, block: false, stun: 0, broke: false, rec: 0, combo: 0, comboT: 0, ko: 0, aiT: 0.6, blockT: 0, seen: false }));
    }
    layout() {
      return { l: "fight", o: { title: "Bean Boxing", hint: "Left is a quick jab. Right is slower and hits harder." } };
    }
    fighter(p) {
      return this.f[0].p === p ? this.f[0] : this.f[1].p === p ? this.f[1] : null;
    }
    input(p, m) {
      const f = this.fighter(p);
      if (f && m.t === "b" && m.d) {
        if (m.b === "l") this.punch(f, "l");
        else if (m.b === "r" || m.b === "a") this.punch(f, "r");
      }
    }
    pop(s, x, y, c, size) {
      this.pops.push({ s, x, y, c: c || CREAM, t: 0.9, size: size || 54 });
    }
    punch(f, type) {
      if (f.act || f.stun > 0 || this.state !== "fight") return;
      const weak = f.stam < COST[type];
      f.stam = Math.max(0, f.stam - COST[type]);
      f.act = { type, t: 0, k: weak ? 1.45 : 1, weak, hit: false };
      this.api.sfx.swing();
    }
    land(f, o, a) {
      const s = this.api.sfx, cx = (f.x + o.x) / 2 + f.dir * 60, cy = FY - S * 0.62;
      let dmg = DMG[a.type] * (a.weak ? 0.6 : 1);
      if (o.block && !o.act && o.stun <= 0 && o.guard > 0) {
        o.guard -= a.type === "l" ? 20 : 36;
        dmg *= 0.12;
        f.combo = 0;
        s.thud();
        this.api.rumble(o.p, 40);
        if (o.guard <= 0) {
          o.guard = 0;
          o.stun = 1.3;
          o.broke = true;
          this.pop("Guard broken!", o.x, cy - 150, "#FF5D73", 64);
          s.crash();
          shake(10);
          this.api.rumble(o.p, 300);
        } else this.pop("Blocked", cx, cy - 60, rgba(CREAM, 0.9), 40);
      } else {
        if (o.act && o.act.t >= DUR[o.act.type].a) {
          dmg *= 1.3;
          this.pop("Counter!", cx, cy - 150, SUN, 60);
        }
        f.combo = f.comboT > 0 ? f.combo + 1 : 1;
        f.comboT = 0.9;
        dmg *= 1 + Math.min(4, f.combo - 1) * 0.1;
        if (f.combo >= 3) this.pop(f.combo + " hit combo", f.x, cy - 230, pcolor(f.p), 44);
        o.rec = 1;
        s.hit();
        shake(a.type === "r" ? 14 : 7);
        this.api.rumble(o.p, a.type === "r" ? 180 : 90);
        this.api.rumble(f.p, 40);
        this.fx.burst(cx, cy, a.type === "r" ? 16 : 9, { color: "#fff6c9", speed: 520, life: 0.4, size: 16, g: 0, shape: "star" });
        this.pop("-" + Math.round(dmg), o.x + rand(-40, 40), cy - 90, "#fff", 46);
      }
      o.hp -= dmg;
      if (o.hp <= 0 && this.state === "fight") {
        o.hp = 0;
        o.ko = 1e-3;
        this.endRound(f, "Knockout!");
      }
    }
    endRound(w, msg) {
      this.state = "over";
      this.st = 0;
      this.msg = msg;
      this.win = w;
      if (w) {
        w.wins++;
        this.api.sfx.cheer();
        this.api.sfx.win();
      } else this.api.sfx.whistle();
      this.f.forEach((f) => {
        f.act = null;
        f.block = false;
      });
    }
    ai(f, o, dt) {
      if (o.act && !o.act.hit) {
        if (!f.seen) {
          f.seen = true;
          if (Math.random() < this.react && !f.act) {
            f.block = true;
            f.blockT = 0.45;
          }
        }
      } else f.seen = false;
      if (f.blockT > 0) {
        f.blockT -= dt;
        if (f.blockT <= 0) f.block = false;
      }
      f.aiT -= dt;
      if (f.aiT <= 0 && !f.act && f.stun <= 0) {
        f.aiT = rand(0.28, 0.75) / this.aggr;
        if (f.stam > 24 && Math.random() < 0.78) {
          f.block = false;
          f.blockT = 0;
          this.punch(f, o.block && Math.random() < 0.6 || Math.random() < 0.34 ? "r" : "l");
        } else if (Math.random() < 0.35) {
          f.block = true;
          f.blockT = rand(0.4, 0.9);
        }
      }
    }
    update(dt) {
      this.t += dt;
      this.st += dt;
      this.fx.update(dt);
      this.pops.forEach((q2) => {
        q2.t -= dt;
        q2.y -= 80 * dt;
      });
      this.pops = this.pops.filter((q2) => q2.t > 0);
      if (this.state === "ready") {
        if (this.st > 1.6) {
          this.state = "fight";
          this.st = 0;
          this.api.sfx.count(0);
        }
      } else if (this.state === "fight") {
        this.time -= dt;
        this.f.forEach((f) => {
          const o = this.f[1 - f.i], i = f.p.in;
          if (f.p.bot || f.p.connected === false) this.ai(f, o, dt);
          else f.block = !!(i.b.b || i.b.u || i.b.d);
          if (f.act) {
            const a = f.act, D = DUR[a.type];
            a.t += dt / a.k;
            if (!a.hit && a.t >= D.w) {
              a.hit = true;
              this.land(f, o, a);
            }
            if (f.act && a.t >= D.e) f.act = null;
          } else f.stam = Math.min(100, f.stam + 24 * dt);
          if (!(f.block && !f.act) && f.stun <= 0) f.guard = Math.min(100, f.guard + 14 * dt);
          if (f.stun > 0) {
            f.stun -= dt;
            if (f.stun <= 0 && f.broke) {
              f.broke = false;
              f.guard = 55;
            }
          }
          f.comboT = Math.max(0, f.comboT - dt);
        });
        if (this.state === "fight" && this.time <= 0) {
          const a = this.f[0], b = this.f[1];
          this.endRound(a.hp === b.hp ? null : a.hp > b.hp ? a : b, a.hp === b.hp ? "Draw" : "Time!");
        }
      } else if (this.state === "over" && this.st > 3) {
        const w = this.f[0].wins >= this.need ? this.f[0] : this.f[1].wins >= this.need ? this.f[1] : null;
        if (w || this.round >= 5) {
          const a = w || (this.f[0].wins >= this.f[1].wins ? this.f[0] : this.f[1]), b = this.f[1 - a.i];
          this.state = "done";
          this.api.end([{ p: a.p, label: "Won " + a.wins + " to " + b.wins }, { p: b.p, label: "Lost " + b.wins + " to " + a.wins }], "Bean Boxing results");
          return;
        }
        this.newRound();
      }
      this.f.forEach((f) => {
        f.rec = Math.max(0, f.rec - dt * 3.2);
        if (f.ko) f.ko = Math.min(1, f.ko + dt * 1.8);
      });
    }
    drawFighter(g2, f) {
      const o = this.f[1 - f.i], d = f.dir, col = pcolor(f.p), t = this.t, bob = Math.sin(t * 5 + f.i * 2) * 8, blocking = f.block && !f.act && f.stun <= 0 && f.guard > 0;
      const won = this.state === "over" && this.win === f, x = f.x - d * f.rec * 46 + (f.stun > 0 ? Math.sin(t * 30) * 6 : 0), y = FY, rot = -d * (f.rec * 0.16 + f.ko * 1.35);
      const face = (X) => ({ x: X, y: y - S * 0.6 });
      const rest = [{ x: x + d * S * 0.4, y: y - S * 0.52 + bob }, { x: x + d * S * 0.2, y: y - S * 0.44 - bob }], guard = [{ x: x + d * S * 0.34, y: y - S * 0.66 }, { x: x + d * S * 0.24, y: y - S * 0.56 }], tgt = face(o.x - d * S * 0.24);
      const gl = [0, 1].map((n) => {
        let q2 = blocking ? guard[n] : rest[n];
        if (f.act && f.act.type === "l" === (n === 0)) {
          const a = f.act, D = DUR[a.type];
          let u;
          if (a.t < D.w) {
            u = -0.18 * (a.t / D.w);
          } else if (a.t < D.a) u = 1;
          else u = 1 - (a.t - D.a) / (D.e - D.a);
          q2 = { x: q2.x + (tgt.x - q2.x) * u, y: q2.y + (tgt.y - q2.y) * u - (a.type === "r" && u > 0 && u < 1 ? Math.sin(u * Math.PI) * 70 : 0) };
        }
        if (won) q2 = { x: x + (n ? -1 : 1) * S * 0.36, y: y - S * 1.05 + Math.sin(t * 9 + n) * 16 };
        if (f.ko) q2 = { x: q2.x - d * f.ko * 120, y: q2.y + f.ko * 260 };
        return q2;
      });
      const glove = (q2, back) => {
        line(g2, won ? x + (back ? -1 : 1) * S * 0.3 : x + d * S * 0.22, y - S * 0.42 + f.ko * 200, q2.x, q2.y, shade(col, -0.25), S * 0.09);
        circle(g2, q2.x, q2.y, S * 0.135, shade(col, back ? -0.3 : -0.12));
        circle(g2, q2.x - S * 0.04, q2.y - S * 0.05, S * 0.04, "rgba(255,255,255,0.35)");
        fillRR(g2, q2.x - d * S * 0.15 - S * 0.03, q2.y - S * 0.07, S * 0.06, S * 0.14, 8, CREAM);
      };
      glove(gl[1], true);
      drawBean(g2, x, y + f.ko * 30, S, col, f.p.face, { rot, look: d, mood: f.ko ? "ko" : won ? "happy" : f.rec > 0.3 || f.stun > 0 ? "shock" : f.act ? "angry" : void 0, squash: blocking ? 0.06 : 0 });
      glove(gl[0], false);
      if (f.stun > 0) for (let n = 0; n < 3; n++) star(g2, x + Math.cos(t * 6 + n * 2.1) * 110, y - S * 1.08 + Math.sin(t * 6 + n * 2.1) * 24, 20, SUN);
    }
    draw(g2) {
      g2.drawImage(sprite("box-bg", 480, 270, (c, w, h) => {
        c.fillStyle = vgrad(c, 0, h, [0, "#0c0a22", 0.6, "#241a55", 1, "#17153B"]);
        c.fillRect(0, 0, w, h);
        const rnd = mulberry(9);
        for (let r = 0; r < 7; r++) for (let x = 4; x < w; x += 9) {
          c.fillStyle = ["#FF5D73", "#45C4F9", "#FFD23F", "#2EE6A6", "#FFF7E6", "#B388FF"][Math.floor(rnd() * 6)];
          c.globalAlpha = 0.25 + r * 0.05;
          c.beginPath();
          c.arc(x + rnd() * 4, 60 + r * 11, 3.2, 0, TAU);
          c.fill();
        }
        c.globalAlpha = 1;
        c.fillStyle = "rgba(255,255,255,0.05)";
        c.beginPath();
        c.moveTo(w * 0.3, 0);
        c.lineTo(w * 0.1, h);
        c.lineTo(w * 0.5, h);
        c.fill();
        c.beginPath();
        c.moveTo(w * 0.7, 0);
        c.lineTo(w * 0.5, h);
        c.lineTo(w * 0.9, h);
        c.fill();
      }), 0, 0, W, H);
      poly(g2, [250, 700, W - 250, 700, W - 40, 1010, 40, 1010], "#e9edf5");
      poly(g2, [40, 1010, W - 40, 1010, W - 40, H, 40, H], "#b9404f");
      poly(g2, [250, 700, W - 250, 700, W - 232, 726, 232, 726], "#d5dae6");
      for (let i = 0; i < 3; i++) {
        const y = 470 + i * 78;
        line(g2, 250, y, W - 250, y, ["#FF5D73", "#FFF7E6", "#45C4F9"][i], 10, "butt");
      }
      fillRR(g2, 226, 430, 44, 290, 12, "#FF5D73");
      fillRR(g2, W - 270, 430, 44, 290, 12, "#45C4F9");
      oval(g2, W / 2, 870, 560, 70, "rgba(0,0,0,0.08)");
      const order = this.f.slice().sort((a, b) => (a.act ? 1 : 0) - (b.act ? 1 : 0));
      order.forEach((f) => this.drawFighter(g2, f));
      this.fx.draw(g2);
      this.pops.forEach((q2) => {
        g2.globalAlpha = clamp(q2.t / 0.3, 0, 1);
        outlineText(g2, q2.s, q2.x, q2.y, q2.size, q2.c, INK, q2.size * 0.22, "center", 700);
        g2.globalAlpha = 1;
      });
      this.f.forEach((f) => {
        const L = f.i === 0, bw2 = 700, x0 = L ? 60 : W - 60 - bw2, col = pcolor(f.p);
        fillRR(g2, x0 - 10, 30, bw2 + 20, 124, 30, "rgba(12,10,34,0.82)");
        beanBadge(g2, L ? x0 + 36 : x0 + bw2 - 36, 68, 30, f.p);
        textFit(g2, f.p.name, L ? x0 + 78 : x0 + bw2 - 78, 52, 300, 28, CREAM, L ? "left" : "right", 700);
        for (let n = 0; n < this.need; n++) star(g2, L ? x0 + bw2 - 30 - n * 44 : x0 + 30 + n * 44, 52, 18, n < f.wins ? SUN : "rgba(255,255,255,0.18)");
        const bar = (y, h, v, c) => {
          fillRR(g2, x0 + 78, y, bw2 - 96, h, h / 2, "rgba(255,255,255,0.14)");
          const w = (bw2 - 96) * clamp(v / 100, 0, 1);
          if (w > 2) fillRR(g2, L ? x0 + 78 : x0 + 78 + (bw2 - 96) - w, y, w, h, h / 2, c);
        };
        bar(76, 30, f.hp, f.hp > 30 ? "#2EE6A6" : "#FF5D73");
        bar(114, 11, f.guard, f.broke ? "#FF5D73" : "#45C4F9");
        bar(131, 11, f.stam, SUN);
      });
      fillRR(g2, W / 2 - 70, 40, 140, 96, 30, "rgba(12,10,34,0.82)");
      text(g2, String(Math.max(0, Math.ceil(this.time))), W / 2, 80, 56, this.time < 10 ? "#FF5D73" : CREAM, "center", 700);
      text(g2, "Round " + this.round, W / 2, 118, 20, rgba(CREAM, 0.6), "center", 700);
      text(g2, "Blue bar is your guard. Yellow is your energy.", W / 2, 1050, 24, rgba(CREAM, 0.7), "center", 500);
      if (this.state === "ready") outlineText(g2, this.st < 1 ? "Round " + this.round : "Fight!", W / 2, 330, 150, SUN, INK, 22, "center", 700);
      else if (this.state === "over") {
        outlineText(g2, this.msg, W / 2, 300, 150, SUN, INK, 22, "center", 700);
        if (this.win) outlineText(g2, this.win.p.name + " takes the round", W / 2, 400, 52, CREAM, INK, 12, "center", 700);
      }
    }
  };
  var boxing_default = {
    id: "boxing",
    name: "Bean Boxing",
    blurb: "One on one in the ring. Jab fast, land the big hook, and block before your guard breaks.",
    min: 1,
    max: 2,
    kind: "sport",
    onDrop: "continue",
    options: [{ id: "len", name: "Match", choices: ["Best of 3 rounds", "One round"] }, { id: "cpu", name: "Computer boxer", choices: ["Easy", "Normal", "Tough"], def: 1 }],
    howto: [["tap", "LEFT is a quick jab, RIGHT is a slow heavy punch"], ["hold", "Hold BLOCK to guard, but a guard can break"], ["shake", "Or jab the phone forward to punch"]],
    cover(g2, w, h, t) {
      g2.fillStyle = "#241a55";
      g2.fillRect(0, 0, w, h);
      poly(g2, [w * 0.1, h * 0.72, w * 0.9, h * 0.72, w, h, 0, h], "#e9edf5");
      for (let i = 0; i < 3; i++) line(g2, 0, h * (0.34 + i * 0.12), w, h * (0.34 + i * 0.12), ["#FF5D73", "#FFF7E6", "#45C4F9"][i], Math.max(2, h * 0.014), "butt");
      const k = Math.max(0, Math.sin(t * 6)) * w * 0.06;
      drawBean(g2, w * 0.3, h * 0.92, h * 0.6, "#45C4F9", 5, { look: 1, mood: "angry" });
      drawBean(g2, w * 0.72 + k * 0.4, h * 0.92, h * 0.6, "#FF9F1C", 2, { look: -1, mood: k > w * 0.03 ? "shock" : void 0, rot: k * 4e-3 });
      circle(g2, w * 0.46 + k, h * 0.52, h * 0.085, "#2a93c9");
      circle(g2, w * 0.58 - k * 0.3, h * 0.6, h * 0.085, "#d4800f");
      if (k > w * 0.04) star(g2, w * 0.56, h * 0.48, h * 0.09, SUN);
    },
    create: (api) => new Boxing(api)
  };

  // src/screen/games/paint.js
  var CELL2 = 36;
  var GW2 = 48;
  var GH2 = 23;
  var AX2 = (W - GW2 * CELL2) / 2;
  var AY2 = 170;
  var TIME2 = 35;
  var Paint = class {
    constructor(api) {
      this.api = api;
      this.humans = api.players;
      this.all = this.humans.concat(makeBots(Math.max(0, 3 - this.humans.length), this.humans));
      this.own = new Uint8Array(GW2 * GH2);
      this.count = this.all.map(() => 0);
      this.cv = document.createElement("canvas");
      this.cv.width = GW2 * CELL2;
      this.cv.height = GH2 * CELL2;
      this.k = this.cv.getContext("2d");
      const n = this.all.length;
      this.all.forEach((p, i) => {
        const a = i / n * TAU;
        p.pt = { x: GW2 * CELL2 / 2 + Math.cos(a) * 520, y: GH2 * CELL2 / 2 + Math.sin(a) * 260, fx: 1, step: 0, big: 0, think: 0, tx: 0, ty: 0 };
      });
      this.t = 0;
      this.done = false;
      this.bombs = [];
      this.nextBomb = 4;
      this.fx = new Particles(160);
    }
    layout() {
      return { l: "stick", o: { title: "Paint Panic", tilt: true, btns: [], hint: "Drag the stick to run and paint" } };
    }
    input() {
    }
    splat(idx, cx, cy, r) {
      const k = this.k, col = pcolor(this.all[idx]), r2 = r * r;
      for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(GH2 - 1, Math.ceil(cy + r)); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(GW2 - 1, Math.ceil(cx + r)); x++) {
        if ((x + 0.5 - cx) * (x + 0.5 - cx) + (y + 0.5 - cy) * (y + 0.5 - cy) > r2) continue;
        const i = y * GW2 + x, o = this.own[i];
        if (o === idx + 1) continue;
        if (o) this.count[o - 1]--;
        this.own[i] = idx + 1;
        this.count[idx]++;
        k.fillStyle = (x + y) % 2 ? col : shade(col, -0.08);
        k.fillRect(x * CELL2, y * CELL2, CELL2, CELL2);
      }
    }
    update(dt) {
      this.t += dt;
      this.fx.update(dt);
      if (this.done) {
        this.endT -= dt;
        if (this.endT <= 0) {
          this.endT = 99;
          const tot = GW2 * GH2;
          this.api.end(this.all.map((p, i) => ({ p, n: this.count[i] })).sort((a, b) => b.n - a.n).map((r) => ({ p: r.p, label: Math.round(r.n / tot * 100) + "% of the floor" })), "Paint Panic results");
        }
        return;
      }
      this.nextBomb -= dt;
      if (this.nextBomb <= 0) {
        this.nextBomb = rand(3.5, 6);
        this.bombs.push({ x: rand(100, GW2 * CELL2 - 100), y: rand(80, GH2 * CELL2 - 80), t: 0 });
      }
      this.all.forEach((p, idx) => {
        const s = p.pt;
        let ix = p.in.x, iy = -p.in.y;
        if (p.bot) {
          s.think -= dt;
          if (s.think <= 0) {
            s.think = rand(0.5, 1.1);
            let best = -1, bd = 1e9;
            const b0 = this.bombs[0];
            if (b0 && Math.random() < 0.6) {
              s.tx = b0.x;
              s.ty = b0.y;
            } else {
              for (let q2 = 0; q2 < 14; q2++) {
                const cx = Math.floor(rand(GW2)), cy = Math.floor(rand(GH2));
                if (this.own[cy * GW2 + cx] !== idx + 1) {
                  const d2 = Math.hypot(cx * CELL2 - s.x, cy * CELL2 - s.y);
                  if (d2 < bd) {
                    bd = d2;
                    best = cy * GW2 + cx;
                  }
                }
              }
              if (best >= 0) {
                s.tx = (best % GW2 + 0.5) * CELL2;
                s.ty = (Math.floor(best / GW2) + 0.5) * CELL2;
              }
            }
          }
          const dx = s.tx - s.x, dy = s.ty - s.y, d = Math.hypot(dx, dy) || 1;
          ix = dx / d * 0.85;
          iy = dy / d * 0.85;
        }
        const m = Math.hypot(ix, iy);
        if (m > 0.12) {
          s.x = clamp(s.x + ix * 430 * dt, 20, GW2 * CELL2 - 20);
          s.y = clamp(s.y + iy * 430 * dt, 20, GH2 * CELL2 - 20);
          s.step += dt * 14;
          if (Math.abs(ix) > 0.2) s.fx = ix > 0 ? 1 : -1;
        }
        s.big = Math.max(0, s.big - dt);
        this.splat(idx, s.x / CELL2, s.y / CELL2, s.big > 0 ? 2.6 : 1.35);
        for (let b = this.bombs.length - 1; b >= 0; b--) {
          const q2 = this.bombs[b];
          if (Math.hypot(q2.x - s.x, q2.y - s.y) < 70) {
            this.bombs.splice(b, 1);
            this.splat(idx, q2.x / CELL2, q2.y / CELL2, 5.2);
            s.big = 3;
            this.api.sfx.splat();
            this.api.rumble(p, 120);
            this.fx.burst(AX2 + q2.x, AY2 + q2.y, 26, { color: pcolor(p), speed: 620, life: 0.7, size: 22, g: 600 });
          }
        }
      });
      this.bombs.forEach((b) => {
        b.t += dt;
      });
      if (this.t >= TIME2) {
        this.done = true;
        this.endT = 2.2;
        this.api.sfx.whistle();
      }
    }
    draw(g2) {
      g2.fillStyle = "#1b1740";
      g2.fillRect(0, 0, W, H);
      fillRR(g2, AX2 - 14, AY2 - 14, GW2 * CELL2 + 28, GH2 * CELL2 + 28, 26, "#2E236C");
      g2.drawImage(sprite("paint-floor", GW2 * 2, GH2 * 2, (k) => {
        for (let y = 0; y < GH2; y++) for (let x2 = 0; x2 < GW2; x2++) {
          k.fillStyle = (x2 + y) % 2 ? "#e9e4f5" : "#dcd6ee";
          k.fillRect(x2 * 2, y * 2, 2, 2);
        }
      }), AX2, AY2, GW2 * CELL2, GH2 * CELL2);
      g2.drawImage(this.cv, AX2, AY2);
      this.bombs.forEach((b) => {
        const r = 34 + Math.sin(b.t * 6) * 4;
        circle(g2, AX2 + b.x, AY2 + b.y + 8, r, "rgba(0,0,0,0.2)");
        circle(g2, AX2 + b.x, AY2 + b.y, r, "#fff");
        for (let i = 0; i < 6; i++) {
          g2.fillStyle = ["#FF5D73", "#45C4F9", "#FFD23F", "#2EE6A6", "#B388FF", "#FF9F1C"][i];
          g2.beginPath();
          g2.moveTo(AX2 + b.x, AY2 + b.y);
          g2.arc(AX2 + b.x, AY2 + b.y, r - 6, i * TAU / 6 + b.t, (i + 1) * TAU / 6 + b.t);
          g2.fill();
        }
      });
      this.all.slice().sort((a, b) => a.pt.y - b.pt.y).forEach((p) => {
        const s = p.pt;
        if (s.big > 0) ring(g2, AX2 + s.x, AY2 + s.y, 96, rgba(pcolor(p), 0.6), 8);
        drawBean(g2, AX2 + s.x, AY2 + s.y + 34, 118, pcolor(p), p.face, { step: s.step, look: s.fx });
        g2.strokeStyle = INK;
        g2.lineWidth = 5;
        g2.beginPath();
        g2.ellipse(AX2 + s.x, AY2 + s.y + 34, 44, 12, 0, 0, TAU);
        g2.stroke();
        textFit(g2, p.name, AX2 + s.x, AY2 + s.y - 104, 180, 24, "#fff", "center", 700);
      });
      this.fx.draw(g2);
      const tot = GW2 * GH2, bw2 = 1300, bx = W / 2 - bw2 / 2;
      fillRR(g2, bx - 8, 62, bw2 + 16, 62, 31, "rgba(12,10,34,0.85)");
      let x = bx;
      this.all.forEach((p, i) => {
        const w = bw2 * this.count[i] / tot;
        if (w > 1) {
          g2.fillStyle = pcolor(p);
          g2.fillRect(x, 70, w, 46);
          if (w > 70) {
            beanBadge(g2, x + 26, 93, 18, p);
            text(g2, Math.round(this.count[i] / tot * 100) + "%", x + 50, 94, 24, INK, "left", 700);
          }
          x += w;
        }
      });
      const left = Math.max(0, TIME2 - this.t);
      text(g2, Math.ceil(left) + " s", W - 150, 94, 52, left < 6 ? "#FF5D73" : CREAM, "center", 700);
      if (this.done) banner(g2, "Brushes down!", 540, 90, INK, SUN);
      else if (this.t < 2.5) banner(g2, "Paint as much floor as you can", 540, 60, CREAM);
    }
    destroy() {
      this.cv.width = 1;
      this.cv.height = 1;
    }
  };
  var paint_default = {
    id: "paint",
    name: "Paint Panic",
    blurb: "Run around and paint the floor your color. Grab a paint bomb for a giant splash.",
    min: 1,
    max: 8,
    kind: "party",
    onDrop: "continue",
    howto: [["stick", "Drag the stick to run. You paint wherever you go"], ["tap", "Paint over the others to steal their floor"], ["hold", "Rainbow paint bombs splash a huge area"]],
    cover(g2, w, h, t) {
      g2.fillStyle = "#e9e4f5";
      g2.fillRect(0, 0, w, h);
      const cs = ["#FF5D73", "#45C4F9", "#FFD23F", "#2EE6A6"];
      for (let i = 0; i < 4; i++) {
        g2.strokeStyle = cs[i];
        g2.lineWidth = h * 0.2;
        g2.lineCap = "round";
        g2.beginPath();
        for (let s = 0; s <= 20; s++) {
          const u = s / 20, x = w * (0.1 + u * 0.8), y = h * (0.2 + i * 0.2) + Math.sin(u * 6 + i * 2 + t) * h * 0.09;
          if (s) g2.lineTo(x, y);
          else g2.moveTo(x, y);
        }
        g2.stroke();
      }
      drawBean(g2, w * 0.78, h * 0.92, h * 0.5, "#B388FF", 1, { step: t * 8, look: 1 });
    },
    create: (api) => new Paint(api)
  };

  // src/screen/games/flap.js
  var GROUND = 960;
  var TOP = 120;
  var GAP0 = 370;
  var PW = 150;
  var BX = 520;
  var Flap = class {
    constructor(api) {
      this.api = api;
      this.humans = api.players;
      this.all = this.humans.concat(makeBots(this.humans.length < 2 ? 2 : this.humans.length < 3 ? 1 : 0, this.humans));
      const n = this.all.length;
      this.all.forEach((p, i) => {
        p.fl = { y: 420 + (i - n / 2) * 40, vy: 0, alive: true, time: 0, x: BX - i * 46, flapT: 0, started: false, bt: 0 };
      });
      this.pipes = [];
      this.dist = 0;
      this.next = 900;
      this.t = 0;
      this.out = [];
      this.fx = new Particles(140);
      this.endT = 0;
      this.score = 0;
    }
    layout(p) {
      return p.fl && !p.fl.alive ? { l: "wait", o: { title: "Flap Dash", sub: "You are out. Cheer for someone." } } : { l: "tap", o: { title: "Flap Dash", label: "FLAP", hint: "Tap to flap. Do not touch anything." } };
    }
    flap(p) {
      const s = p.fl;
      if (!s.alive) return;
      s.vy = -620;
      s.flapT = 0.18;
      s.started = true;
      if (!p.bot) this.api.sfx.bounce();
    }
    input(p, m) {
      if (m.t === "b" && m.d) this.flap(p);
    }
    kill(p) {
      const s = p.fl;
      if (!s.alive) return;
      s.alive = false;
      s.time = this.t;
      this.out.push(p);
      this.api.sfx.hit();
      this.api.rumble(p, 300);
      shake(8);
      this.fx.burst(s.x, s.y - 50, 18, { color: pcolor(p), speed: 420, life: 0.7, size: 16, g: 900 });
      this.api.layout(p);
    }
    update(dt) {
      this.t += dt;
      this.fx.update(dt);
      const speed = Math.min(560, 300 + this.t * 9), alive = this.all.filter((p) => p.fl.alive);
      if (this.endT) {
        this.endT -= dt;
        if (this.endT <= 0) {
          this.endT = 99;
          const order = alive.concat(this.out.slice().reverse());
          this.api.end(order.map((p) => ({ p, label: p.fl.alive ? "Still flying" : p.fl.time.toFixed(1) + " s" })), "Flap Dash results");
        }
      }
      this.dist += speed * dt;
      this.next -= speed * dt;
      if (this.next <= 0) {
        const gap = Math.max(250, GAP0 - this.t * 3);
        this.pipes.push({ x: W + PW, gy: rand(TOP + 110 + gap / 2, GROUND - 110 - gap / 2), gap, passed: false });
        this.next = rand(640, 840);
      }
      this.pipes.forEach((q2) => {
        q2.x -= speed * dt;
        if (!q2.passed && q2.x + PW < BX - 200) {
          q2.passed = true;
          this.score++;
          if (alive.length) this.api.sfx.tick();
        }
      });
      this.pipes = this.pipes.filter((q2) => q2.x > -PW - 20);
      this.all.forEach((p) => {
        const s = p.fl;
        s.flapT = Math.max(0, s.flapT - dt);
        if (!s.alive) {
          s.vy += 2200 * dt;
          s.y = Math.min(GROUND, s.y + s.vy * dt);
          s.x -= speed * dt * 0.6;
          return;
        }
        const ahead = this.pipes.find((q2) => q2.x + PW > s.x - 50);
        if (p.bot) {
          s.bt -= dt;
          const ty = ahead ? ahead.gy + 55 + (p.fl.wob || (p.fl.wob = rand(-45, 45))) : 520;
          if (s.y > ty && s.vy > -100 && s.bt <= 0) {
            this.flap(p);
            s.bt = rand(0.08, 0.2);
            if (Math.random() < 0.012 + this.t * 12e-4) s.bt = 0.7;
          }
        }
        if (!s.started && this.t < 2.2) {
          s.y += Math.sin(this.t * 5 + s.x) * 30 * dt;
          return;
        }
        s.vy += 1900 * dt;
        s.y += s.vy * dt;
        if (s.y > GROUND || s.y < TOP + 50) {
          s.y = clamp(s.y, TOP + 50, GROUND);
          this.kill(p);
          return;
        }
        if (ahead && s.x + 42 > ahead.x && s.x - 42 < ahead.x + PW && (s.y - 100 < ahead.gy - ahead.gap / 2 || s.y > ahead.gy + ahead.gap / 2)) this.kill(p);
      });
      if (!this.endT && (alive.length <= (this.all.length > 1 ? 1 : 0) || this.t > 75)) {
        this.endT = alive.length ? 1.6 : 1.2;
        if (alive[0]) this.api.sfx.win();
      }
    }
    draw(g2) {
      g2.drawImage(sprite("flap-sky", 16, 270, (k, w, h) => {
        k.fillStyle = vgrad(k, 0, h, [0, "#3aa0ff", 0.9, "#c9ecff", 1, "#c9ecff"]);
        k.fillRect(0, 0, w, h);
      }), 0, 0, W, H);
      for (let i = 0; i < 6; i++) {
        const x = ((i * 420 - this.dist * 0.25) % (W + 400) + W + 400) % (W + 400) - 200, y = 200 + i * 137 % 380;
        oval(g2, x, y, 110, 34, "rgba(255,255,255,0.75)");
        oval(g2, x - 50, y + 12, 70, 26, "rgba(255,255,255,0.75)");
        oval(g2, x + 46, y - 16, 64, 28, "rgba(255,255,255,0.75)");
      }
      for (let i = 0; i < 9; i++) {
        const x = ((i * 260 - this.dist * 0.5) % (W + 300) + W + 300) % (W + 300) - 150, hh = 120 + i * 67 % 130;
        g2.fillStyle = "#7fcf8a";
        g2.beginPath();
        g2.moveTo(x - 190, GROUND);
        g2.quadraticCurveTo(x, GROUND - hh * 2, x + 190, GROUND);
        g2.fill();
      }
      this.pipes.forEach((q2) => {
        const t1 = q2.gy - q2.gap / 2, b1 = q2.gy + q2.gap / 2;
        [[TOP - 40, t1], [b1, GROUND + 20]].forEach((seg, n) => {
          fillRR(g2, q2.x, seg[0], PW, seg[1] - seg[0], 20, "#2bb673");
          g2.fillStyle = "#239e62";
          g2.fillRect(q2.x + PW * 0.62, seg[0] + 10, PW * 0.2, seg[1] - seg[0] - 20);
          g2.fillStyle = "rgba(255,255,255,0.25)";
          g2.fillRect(q2.x + PW * 0.12, seg[0] + 10, PW * 0.12, seg[1] - seg[0] - 20);
          fillRR(g2, q2.x - 14, n ? b1 : t1 - 54, PW + 28, 54, 16, "#35c983");
        });
      });
      g2.fillStyle = "#e6c27a";
      g2.fillRect(0, GROUND, W, H - GROUND);
      g2.fillStyle = "#58b96b";
      g2.fillRect(0, GROUND, W, 26);
      for (let x = -(this.dist % 80); x < W; x += 80) {
        g2.fillStyle = "#4aa85e";
        g2.fillRect(x, GROUND, 40, 26);
      }
      g2.fillStyle = "rgba(12,10,34,0.55)";
      g2.fillRect(0, 0, W, TOP);
      this.all.slice().reverse().forEach((p) => {
        const s = p.fl, rot = clamp(s.vy / 900, -0.5, 1.1), c = pcolor(p);
        if (!s.alive && s.y >= GROUND && s.x < -100) return;
        g2.save();
        g2.translate(s.x, s.y - 50);
        g2.rotate(s.alive ? rot : this.t * 9);
        const wy = s.flapT > 0 ? 26 : -14;
        oval(g2, -44, 0 + wy * 0.3, 30, 16, shade(c, -0.25), s.flapT > 0 ? 0.7 : -0.5);
        g2.restore();
        drawBean(g2, s.x, s.y, 104, c, p.face, { rot: s.alive ? rot * 0.6 : this.t * 9, shadow: false, mood: s.alive ? void 0 : "ko", look: 1 });
        if (s.alive && (this.t < 4 || !p.bot)) textFit(g2, p.name, s.x, s.y - 128, 170, 22, "#fff", "center", 700);
      });
      this.fx.draw(g2);
      scoreStrip(g2, this.all, (p) => p.fl.alive ? "In" : "Out", 22);
      text(g2, String(this.score), W - 120, 190, 80, "rgba(255,255,255,0.9)", "center", 700);
      if (this.t < 2.2) banner(g2, "Tap FLAP to stay in the air", 560, 64, CREAM);
      else if (this.endT && this.endT < 90) {
        const w = this.all.filter((p) => p.fl.alive)[0];
        banner(g2, w ? w.name + " is the last one flying" : "Everybody crashed", 540, 70, INK, SUN);
      }
    }
  };
  var flap_default = {
    id: "flap",
    name: "Flap Dash",
    blurb: "Tap to flap through the gaps. One touch and you are out. The last bean in the air wins.",
    min: 1,
    max: 8,
    kind: "party",
    onDrop: "continue",
    howto: [["tap", "Tap FLAP to hop upward. Let go to fall"], ["hold", "Fly through the gaps between the pillars"], ["tap", "It speeds up. Last bean flying wins"]],
    cover(g2, w, h, t) {
      g2.fillStyle = "#6fc3ff";
      g2.fillRect(0, 0, w, h);
      g2.fillStyle = "#58b96b";
      g2.fillRect(0, h * 0.9, w, h * 0.1);
      [[0.3, 0.42], [0.72, 0.6]].forEach((q2) => {
        fillRR(g2, w * q2[0], -10, w * 0.13, h * (q2[1] - 0.2) + 10, 8, "#2bb673");
        fillRR(g2, w * q2[0], h * (q2[1] + 0.2), w * 0.13, h, 8, "#2bb673");
      });
      const y = h * (0.5 + Math.sin(t * 4) * 0.12);
      drawBean(g2, w * 0.52, y + h * 0.18, h * 0.36, "#FFD23F", 1, { shadow: false, rot: Math.cos(t * 4) * 0.3, look: 1 });
    },
    create: (api) => new Flap(api)
  };

  // src/screen/games/tug.js
  var CX2 = W / 2;
  var GY = 800;
  var WIN2 = 2;
  var Tug = class {
    constructor(api) {
      this.api = api;
      const hum = api.players, need = Math.max(1, Math.ceil(hum.length / 2)), bots = makeBots(need * 2 - hum.length, hum);
      this.teams = [[], []];
      hum.forEach((p, i) => this.teams[i % 2].push(p));
      let bi = 0;
      for (let s = 0; s < 2; s++) while (this.teams[s].length < need) this.teams[s].push(bots[bi++]);
      this.all = this.teams[0].concat(this.teams[1]);
      this.all.forEach((p) => {
        p.tg = { e: 0, last: "", pace: rand(0.5, 0.74), wob: rand(6), step: 0 };
      });
      this.wins = [0, 0];
      this.round = 0;
      this.fx = new Particles(120);
      this.t = 0;
      this.newRound();
    }
    newRound() {
      this.round++;
      this.pos = 0;
      this.state = "ready";
      this.st = 0;
      this.all.forEach((p) => {
        p.tg.e = 0;
      });
    }
    layout() {
      return { l: "dash", o: { title: "Tug of War" } };
    }
    input(p, m) {
      const s = p.tg;
      if (this.state !== "pull") return;
      if (m.t === "b" && m.d && (m.b === "l" || m.b === "r") && m.b !== s.last) {
        s.last = m.b;
        s.e = clamp(s.e + 0.16, 0, 1);
      } else if (m.t === "b" && m.d && m.b === "a") s.e = clamp(s.e + 0.1, 0, 1);
      else if (m.t === "k") s.e = Math.max(s.e, clamp(m.v * 1.15, 0, 1));
    }
    update(dt) {
      this.t += dt;
      this.st += dt;
      this.fx.update(dt);
      if (this.state === "ready") {
        if (this.st > 1.8) {
          this.state = "pull";
          this.st = 0;
          this.api.sfx.whistle();
        }
        return;
      }
      if (this.state === "pull") {
        const f = [0, 0];
        this.teams.forEach((tm, s) => tm.forEach((p) => {
          const q2 = p.tg;
          if (p.bot) q2.e = clamp(q2.pace + Math.sin(this.t * 2.1 + q2.wob) * 0.16, 0, 1);
          f[s] += q2.e;
          q2.step += dt * (4 + q2.e * 14);
          if (!p.bot) q2.e = Math.max(0, q2.e - dt * 0.9);
        }));
        const n = this.teams[0].length;
        this.pos = clamp(this.pos + (f[1] - f[0]) / n * 0.34 * dt, -1, 1);
        if (Math.abs(f[1] - f[0]) > 0.2 && Math.random() < 0.25) this.fx.emit({ x: CX2 + this.pos * 420 + rand(-30, 30), y: GY - 150, vx: rand(-80, 80), vy: -rand(40, 160), life: 0.4, size: rand(6, 12), color: "#fff3c4", g: 300 });
        if (Math.abs(this.pos) >= 1 || this.st > 30) {
          const w = this.pos === 0 ? f[1] >= f[0] ? 1 : 0 : this.pos > 0 ? 1 : 0;
          this.wins[w]++;
          this.won = w;
          this.state = "over";
          this.st = 0;
          this.api.sfx.splash();
          this.api.sfx.cheer();
          shake(12);
          this.fx.burst(CX2, GY - 20, 40, { color: "#7a5230", speed: 620, life: 0.9, size: 22, g: 1300, a0: -Math.PI, spread: Math.PI });
          this.all.forEach((p) => this.api.rumble(p, 200));
        }
      } else if (this.state === "over" && this.st > 2.8) {
        if (this.wins[this.won] >= WIN2) {
          const w = this.won, sc2 = this.wins;
          this.state = "done";
          this.api.end(this.teams[w].map((p) => ({ p, label: "Won " + sc2[w] + " to " + sc2[1 - w] })).concat(this.teams[1 - w].map((p) => ({ p, label: "Lost " + sc2[1 - w] + " to " + sc2[w] }))), "Tug of War results");
          return;
        }
        this.newRound();
      }
    }
    draw(g2) {
      g2.drawImage(sprite("tug-bg", 480, 270, (k, w, h) => {
        k.fillStyle = vgrad(k, 0, h * 0.62, [0, "#45C4F9", 1, "#d6f3ff"]);
        k.fillRect(0, 0, w, h);
        k.fillStyle = "#6cc27a";
        k.beginPath();
        k.moveTo(0, h * 0.6);
        for (let x = 0; x <= w; x += 12) k.lineTo(x, h * 0.56 - Math.sin(x * 0.03) * 10 - Math.sin(x * 0.011) * 14);
        k.lineTo(w, h);
        k.lineTo(0, h);
        k.fill();
        k.fillStyle = "#58b96b";
        k.fillRect(0, h * 0.68, w, h * 0.32);
        k.fillStyle = "#4fae62";
        for (let i = 0; i < 12; i++) k.fillRect(i * 40, h * 0.68, 20, h * 0.32);
      }), 0, 0, W, H);
      oval(g2, CX2, GY + 8, 210, 46, "#5c3d22");
      oval(g2, CX2, GY + 2, 190, 36, "#7a5230");
      oval(g2, CX2 - 50, GY - 4, 50, 10, "rgba(255,255,255,0.12)");
      const off = this.pos * 420, ry = GY - 150, lose = this.state === "over" ? 1 - this.won : -1;
      line(g2, CX2 + off - 760, ry, CX2 + off + 760, ry, "#c9a15a", 14, "butt");
      line(g2, CX2 + off - 760, ry - 3, CX2 + off + 760, ry - 3, "#e6c27a", 5, "butt");
      fillRR(g2, CX2 + off - 8, ry - 56, 16, 112, 6, "#FF5D73");
      g2.fillStyle = "#fff";
      g2.beginPath();
      g2.moveTo(CX2 + off, ry + 56);
      g2.lineTo(CX2 + off - 22, ry + 96);
      g2.lineTo(CX2 + off + 22, ry + 96);
      g2.fill();
      this.teams.forEach((tm, s) => tm.forEach((p, i) => {
        const sd = s ? 1 : -1, q2 = p.tg, x = CX2 + off + sd * (250 + i * 170), fallen = lose === s, lean = this.state === "pull" ? sd * (0.18 + q2.e * 0.22) : 0;
        drawBean(g2, fallen ? x - sd * 120 : x, GY + (fallen ? 20 : 0), 220, pcolor(p), p.face, { rot: fallen ? -sd * 1.3 : lean, step: this.state === "pull" ? q2.step : void 0, look: -sd, mood: fallen ? "ko" : this.state === "over" ? "happy" : q2.e > 0.6 ? "angry" : void 0, arms: fallen ? void 0 : [sd > 0 ? 3.3 : null, sd > 0 ? null : -0.2] });
        textFit(g2, p.name, x, GY + 74, 160, 26, "#fff", "center", 700);
        if (this.state === "pull" && !p.bot) {
          fillRR(g2, x - 60, GY + 96, 120, 14, 7, "rgba(12,10,34,0.5)");
          fillRR(g2, x - 60, GY + 96, 120 * q2.e, 14, 7, SUN);
        }
      }));
      this.fx.draw(g2);
      fillRR(g2, CX2 - 300, 30, 600, 96, 34, "rgba(12,10,34,0.85)");
      [0, 1].forEach((s) => {
        const sd = s ? 1 : -1;
        this.teams[s].slice(0, 3).forEach((p, i) => beanBadge(g2, CX2 + sd * (250 - i * 44), 78, 22, p));
        text(g2, String(this.wins[s]), CX2 + sd * 70, 80, 64, CREAM, "center", 700);
      });
      text(g2, "to " + WIN2, CX2, 82, 22, rgba(CREAM, 0.55), "center", 500);
      if (this.state === "ready") banner(g2, this.st < 1 ? "Round " + this.round : "Get ready to pull", 300, 80, CREAM);
      else if (this.state === "over") banner(g2, "Splash! " + this.teams[this.won].map((p) => p.name).join(" and ") + " win the round", 300, 60, INK, SUN);
      else if (this.st < 2) banner(g2, "Pull!", 300, 110, INK, SUN);
    }
  };
  var tug_default = {
    id: "tug",
    name: "Tug of War",
    blurb: "Two teams, one rope and a mud puddle. Shake or tap as fast as you can to drag the others in.",
    min: 1,
    max: 8,
    kind: "party",
    onDrop: "continue",
    howto: [["shake", "Shake the phone, or tap L and R in turn"], ["hold", "Pull the flag over to your side"], ["tap", "First team to win 2 rounds takes it"]],
    cover(g2, w, h, t) {
      g2.fillStyle = "#8fd8ff";
      g2.fillRect(0, 0, w, h);
      g2.fillStyle = "#58b96b";
      g2.fillRect(0, h * 0.7, w, h * 0.3);
      oval(g2, w / 2, h * 0.86, w * 0.16, h * 0.07, "#7a5230");
      const k = Math.sin(t * 3) * w * 0.03;
      line(g2, 0, h * 0.56, w, h * 0.56, "#c9a15a", Math.max(3, h * 0.03), "butt");
      fillRR(g2, w / 2 + k - w * 8e-3, h * 0.46, w * 0.016, h * 0.2, 3, "#FF5D73");
      drawBean(g2, w * 0.2 + k, h * 0.9, h * 0.5, "#45C4F9", 5, { rot: -0.25, look: 1, mood: "angry" });
      drawBean(g2, w * 0.8 + k, h * 0.9, h * 0.5, "#FF9F1C", 5, { rot: 0.25, look: -1, mood: "angry" });
    },
    create: (api) => new Tug(api)
  };

  // src/screen/games/coins.js
  var AX3 = 90;
  var AY3 = 150;
  var AW2 = W - 180;
  var AH2 = 800;
  var TIME3 = 40;
  var Coins = class {
    constructor(api) {
      this.api = api;
      this.humans = api.players;
      this.all = this.humans.concat(makeBots(Math.max(0, 3 - this.humans.length), this.humans));
      const n = this.all.length;
      this.all.forEach((p, i) => {
        const a = i / n * TAU;
        p.cn = { x: AW2 / 2 + Math.cos(a) * 420, y: AH2 / 2 + Math.sin(a) * 240, n: 0, stun: 0, step: 0, fx: 1, think: 0, tx: 0, ty: 0 };
      });
      this.items = [];
      this.grumps = [{ x: AW2 / 2, y: AH2 / 2, a: rand(TAU), tg: null }];
      this.t = 0;
      this.spawn = 0;
      this.fx = new Particles(160);
      this.pops = [];
      this.done = false;
      for (let i = 0; i < 10; i++) this.drop();
    }
    drop() {
      const gem = Math.random() < 0.14;
      this.items.push({ x: rand(50, AW2 - 50), y: rand(50, AH2 - 50), gem, t: rand(6) });
    }
    layout() {
      return { l: "stick", o: { title: "Coin Chase", tilt: true, btns: [], hint: "Drag the stick to run" } };
    }
    input() {
    }
    update(dt) {
      this.t += dt;
      this.fx.update(dt);
      this.pops.forEach((q2) => {
        q2.t -= dt;
        q2.y -= 70 * dt;
      });
      this.pops = this.pops.filter((q2) => q2.t > 0);
      if (this.done) {
        this.endT -= dt;
        if (this.endT <= 0) {
          this.endT = 99;
          this.api.end(this.all.slice().sort((a, b) => b.cn.n - a.cn.n).map((p) => ({ p, label: p.cn.n + (p.cn.n === 1 ? " coin" : " coins") })), "Coin Chase results");
        }
        return;
      }
      this.spawn -= dt;
      if (this.spawn <= 0 && this.items.length < 16) {
        this.drop();
        this.spawn = rand(0.35, 0.8);
      }
      if (this.grumps.length < 2 && this.t > 18) this.grumps.push({ x: 60, y: 60, a: 0, tg: null });
      this.all.forEach((p) => {
        const s = p.cn;
        s.stun = Math.max(0, s.stun - dt);
        let ix = p.in.x, iy = -p.in.y;
        if (p.bot) {
          s.think -= dt;
          if (s.think <= 0) {
            s.think = rand(0.25, 0.5);
            let best = null, bd = 1e9;
            this.items.forEach((it) => {
              const d2 = Math.hypot(it.x - s.x, it.y - s.y) / (it.gem ? 2 : 1);
              if (d2 < bd) {
                bd = d2;
                best = it;
              }
            });
            if (best) {
              s.tx = best.x;
              s.ty = best.y;
            }
          }
          let dx = s.tx - s.x, dy = s.ty - s.y;
          this.grumps.forEach((gr) => {
            const d2 = Math.hypot(gr.x - s.x, gr.y - s.y);
            if (d2 < 230) {
              dx -= (gr.x - s.x) / d2 * 400;
              dy -= (gr.y - s.y) / d2 * 400;
            }
          });
          const d = Math.hypot(dx, dy) || 1;
          ix = dx / d * 0.82;
          iy = dy / d * 0.82;
        }
        if (s.stun <= 0 && Math.hypot(ix, iy) > 0.12) {
          s.x = clamp(s.x + ix * 470 * dt, 30, AW2 - 30);
          s.y = clamp(s.y + iy * 470 * dt, 30, AH2 - 30);
          s.step += dt * 15;
          if (Math.abs(ix) > 0.2) s.fx = ix > 0 ? 1 : -1;
        }
        for (let i = this.items.length - 1; i >= 0; i--) {
          const it = this.items[i];
          if (Math.hypot(it.x - s.x, it.y - s.y) < 62) {
            this.items.splice(i, 1);
            const v = it.gem ? 3 : 1;
            s.n += v;
            if (!p.bot) {
              this.api.sfx.coin();
              this.api.rumble(p, 25);
            }
            this.pops.push({ x: AX3 + it.x, y: AY3 + it.y - 40, s: "+" + v, c: pcolor(p), t: 0.7 });
            this.fx.burst(AX3 + it.x, AY3 + it.y, it.gem ? 14 : 6, { color: it.gem ? "#45f0ff" : SUN, speed: 300, life: 0.4, size: 10, g: 0, shape: it.gem ? "star" : "c" });
          }
        }
      });
      this.grumps.forEach((gr) => {
        let best = null, bd = 1e9;
        this.all.forEach((p) => {
          const d = Math.hypot(p.cn.x - gr.x, p.cn.y - gr.y) - p.cn.n * 6;
          if (p.cn.stun <= 0 && d < bd) {
            bd = d;
            best = p;
          }
        });
        if (best) {
          const ta = Math.atan2(best.cn.y - gr.y, best.cn.x - gr.x);
          let da = ta - gr.a;
          while (da > Math.PI) da -= TAU;
          while (da < -Math.PI) da += TAU;
          gr.a += clamp(da, -2.2 * dt, 2.2 * dt);
        }
        const sp = 250 + this.t * 2.5;
        gr.x = clamp(gr.x + Math.cos(gr.a) * sp * dt, 40, AW2 - 40);
        gr.y = clamp(gr.y + Math.sin(gr.a) * sp * dt, 40, AH2 - 40);
        this.all.forEach((p) => {
          const s = p.cn;
          if (s.stun <= 0 && Math.hypot(s.x - gr.x, s.y - gr.y) < 82) {
            const lost = Math.min(3, s.n);
            s.n -= lost;
            s.stun = 1.4;
            this.api.sfx.buzz();
            this.api.rumble(p, 300);
            for (let i = 0; i < lost; i++) this.items.push({ x: clamp(s.x + rand(-170, 170), 40, AW2 - 40), y: clamp(s.y + rand(-170, 170), 40, AH2 - 40), gem: false, t: rand(6) });
            if (lost) this.pops.push({ x: AX3 + s.x, y: AY3 + s.y - 120, s: "-" + lost, c: "#FF5D73", t: 0.9 });
          }
        });
      });
      if (this.t >= TIME3) {
        this.done = true;
        this.endT = 2;
        this.api.sfx.whistle();
      }
    }
    draw(g2) {
      g2.drawImage(sprite("coins-bg", 480, 270, (k, w, h) => {
        k.fillStyle = "#143d2b";
        k.fillRect(0, 0, w, h);
      }), 0, 0, W, H);
      fillRR(g2, AX3 - 16, AY3 - 16, AW2 + 32, AH2 + 32, 40, "#0f2e20");
      g2.drawImage(sprite("coins-floor", 435, 200, (k, w, h) => {
        for (let y = 0; y < 8; y++) for (let x = 0; x < 18; x++) {
          k.fillStyle = (x + y) % 2 ? "#3fa66a" : "#47b374";
          k.fillRect(x * 25, y * 25, 25, 25);
        }
      }), AX3, AY3, AW2, AH2);
      this.items.forEach((it) => {
        const x = AX3 + it.x, y = AY3 + it.y + Math.sin(this.t * 4 + it.t) * 6;
        oval(g2, x, AY3 + it.y + 30, 22, 7, "rgba(0,0,0,0.2)");
        if (it.gem) {
          g2.save();
          g2.translate(x, y);
          g2.rotate(Math.sin(this.t * 3 + it.t) * 0.2);
          g2.fillStyle = "#45f0ff";
          g2.beginPath();
          g2.moveTo(0, -30);
          g2.lineTo(26, -8);
          g2.lineTo(0, 30);
          g2.lineTo(-26, -8);
          g2.fill();
          g2.fillStyle = "rgba(255,255,255,0.55)";
          g2.beginPath();
          g2.moveTo(0, -30);
          g2.lineTo(-26, -8);
          g2.lineTo(0, -4);
          g2.fill();
          g2.restore();
        } else {
          const sx = Math.abs(Math.cos(this.t * 3 + it.t));
          oval(g2, x, y, 24 * (0.25 + sx * 0.75), 24, "#e0a800");
          oval(g2, x, y, 17 * (0.25 + sx * 0.75), 17, SUN);
        }
      });
      const ents = this.all.map((p) => ({ y: p.cn.y, p })).concat(this.grumps.map((gr) => ({ y: gr.y, gr }))).sort((a, b) => a.y - b.y);
      ents.forEach((e) => {
        if (e.gr) {
          const x2 = AX3 + e.gr.x, y2 = AY3 + e.gr.y;
          oval(g2, x2, y2 + 54, 56, 14, "rgba(0,0,0,0.25)");
          g2.save();
          g2.translate(x2, y2);
          g2.rotate(Math.sin(this.t * 6) * 0.15);
          star(g2, 0, 0, 78, "#5b4a7a", 9, 0.72);
          circle(g2, 0, 0, 48, "#6b5a8a");
          circle(g2, -18, -8, 11, "#fff");
          circle(g2, 18, -8, 11, "#fff");
          circle(g2, -15, -6, 5, INK);
          circle(g2, 21, -6, 5, INK);
          g2.strokeStyle = INK;
          g2.lineWidth = 6;
          g2.lineCap = "round";
          g2.beginPath();
          g2.moveTo(-32, -26);
          g2.lineTo(-8, -17);
          g2.moveTo(32, -26);
          g2.lineTo(8, -17);
          g2.moveTo(-16, 24);
          g2.quadraticCurveTo(0, 12, 16, 24);
          g2.stroke();
          g2.restore();
          return;
        }
        const p = e.p, s = p.cn, x = AX3 + s.x, y = AY3 + s.y + 40;
        drawBean(g2, x, y, 124, pcolor(p), p.face, { step: s.step, look: s.fx, mood: s.stun > 0 ? "ko" : void 0, rot: s.stun > 0 ? Math.sin(this.t * 20) * 0.2 : 0 });
        textFit(g2, p.name + "  " + s.n, x, y - 142, 220, 24, "#fff", "center", 700);
      });
      this.fx.draw(g2);
      this.pops.forEach((q2) => {
        g2.globalAlpha = clamp(q2.t / 0.3, 0, 1);
        text(g2, q2.s, q2.x, q2.y, 52, q2.c, "center", 700);
        g2.globalAlpha = 1;
      });
      scoreStrip(g2, this.all, (p) => p.cn.n, 22);
      const left = Math.max(0, TIME3 - this.t);
      fillRR(g2, W - 230, 990, 190, 76, 30, "rgba(12,10,34,0.72)");
      text(g2, Math.ceil(left) + " s", W - 135, 1030, 48, left < 6 ? "#FF5D73" : CREAM, "center", 700);
      if (this.done) banner(g2, "Time is up", 540, 90, INK, SUN);
      else if (this.t < 2.5) banner(g2, "Grab coins. Run from the grump.", 540, 60, CREAM);
    }
  };
  var coins_default = {
    id: "coins",
    name: "Coin Chase",
    blurb: "Grab coins and gems before the others do, and keep away from the grump or it knocks coins out of you.",
    min: 1,
    max: 8,
    kind: "party",
    onDrop: "continue",
    howto: [["stick", "Drag the stick to run"], ["tap", "Coins are worth 1, blue gems are worth 3"], ["hold", "The grump knocks 3 coins out of you"]],
    cover(g2, w, h, t) {
      g2.fillStyle = "#3fa66a";
      g2.fillRect(0, 0, w, h);
      for (let i = 0; i < 7; i++) {
        const x = w * (0.12 + i * 0.13), y = h * (0.3 + i * 37 % 50 / 100), sx = Math.abs(Math.cos(t * 3 + i));
        oval(g2, x, y, h * 0.06 * (0.25 + sx * 0.75), h * 0.06, "#e0a800");
        oval(g2, x, y, h * 0.042 * (0.25 + sx * 0.75), h * 0.042, SUN);
      }
      drawBean(g2, w * 0.32, h * 0.95, h * 0.44, "#FF5D73", 1, { step: t * 9, look: 1 });
      star(g2, w * 0.76, h * 0.68, h * 0.2, "#5b4a7a", 9, 0.72);
      circle(g2, w * 0.76, h * 0.68, h * 0.12, "#6b5a8a");
      circle(g2, w * 0.73, h * 0.66, h * 0.025, "#fff");
      circle(g2, w * 0.79, h * 0.66, h * 0.025, "#fff");
    },
    create: (api) => new Coins(api)
  };

  // src/screen/games/words.js
  var MODES = {
    punch: { name: "Punchline", min: 3, c1: "#ff5d73", c2: "#6a1b9a", sym: "HA!" },
    fib: { name: "Fib Factory", min: 2, c1: "#19b38a", c2: "#0b4f6c", sym: "?!" },
    quiz: { name: "Quiz Rush", min: 1, c1: "#3b6fd9", c2: "#1b1464", sym: "ABC" },
    likely: { name: "Most Likely", min: 3, c1: "#ff9f1c", c2: "#c2185b", sym: "YOU" }
  };
  var PUNCH = ["The worst thing to say on a first date", "A terrible name for a perfume", "What the dog is really thinking when you leave the house", "The worst thing to hear from your dentist", "A rejected flavor of ice cream", "The real reason the dinosaurs died out", "Something you should never say at a funeral", "The most useless superpower", "A bad thing to shout in a crowded elevator", "What grandma is secretly hiding in her handbag", "The worst thing to find in your burrito", "A terrible slogan for a toilet paper brand", "What aliens will find weirdest about humans", "The worst excuse for being late to work", "Something you do not want to hear from your pilot", "A bad name for a retirement home", "The title of the most boring movie ever made", "What your butt would say if it could talk", "The worst thing to bring to a potluck", "A sign that your babysitter is a bit sketchy", "The least impressive world record", "What they really put in hot dogs", "A terrible theme for a kid's birthday party", "The worst thing to yell during a wedding", "A new and awful Olympic sport", "What the Tooth Fairy does with all those teeth", "The worst advice a doctor could give", "The only thing that could make a fart worse", "A bad time to burst into song", "The worst name for a pet goldfish", "Something you should never search for at work", "A rejected name for a boy band", "The worst thing to say to a police officer", "Why the chicken really crossed the road", "A terrible thing to put on a pizza", "The secret to a long and miserable marriage", "What Santa does for the other 364 days", "The worst thing to whisper in someone's ear", "A product nobody asked for: the electric _____", "The grossest thing in the school cafeteria", "What is really at the bottom of the ocean", "The dumbest reason to call an ambulance", "A rude thing to carve into a pumpkin", "The least scary monster in the world", "What your phone says about you behind your back", "The worst job for someone who never stops farting", "The first rule of Nap Club", "A bad thing to say when you meet your partner's parents", "What is actually in the teachers' lounge", "The worst tattoo to get on your forehead", "A smell that should be a candle but is not", "The real reason your uncle is not allowed back at the zoo", "The worst thing to hear in a public bathroom", "A terrible name for a baby", "What cats would do if they had thumbs", "The worst prize on a game show"];
  var FINAL = ["Sum up everyone in this room in a few words", "The title of this group's reality TV show", "The worst team name for the people in this room", "What tonight will be remembered for", "A warning label this group should come with"];
  var FIBS = [["A group of flamingos is called a _____.", "flamboyance"], ["The dot over a lowercase i is called a _____.", "tittle"], ["In Switzerland it is against the law to own just one _____.", "guinea pig"], ["A baby puffin is called a _____.", "puffling"], ["Scotland's national animal is the _____.", "unicorn"], ["The plastic tip of a shoelace is called an _____.", "aglet"], ["Wombat poop is shaped like a _____.", "cube"], ["Bubble wrap was first sold as _____.", "wallpaper"], ["The first thing ever sold on eBay was a broken _____.", "laser pointer"], ["The man who designed the Pringles can had his ashes buried in a _____.", "pringles can"], ["An octopus has three _____.", "hearts"], ["Sea otters hold _____ while they sleep so they do not drift apart.", "hands"], ["Bananas are very slightly _____.", "radioactive"], ["A shrimp's heart is in its _____.", "head"], ["A group of owls is called a _____.", "parliament"], ["The # symbol is officially called an _____.", "octothorpe"], ["Before orange ones took over, most carrots were _____.", "purple"], ["The smell of rain on dry ground is called _____.", "petrichor"], ["The king of hearts is the only king in the deck without a _____.", "mustache"], ["Astronauts say space smells like seared _____.", "steak"], ['In 1932 the Australian army lost a "war" against _____.', "emus"], ["A snail can sleep for up to three _____.", "years"], ["A group of crows is called a _____.", "murder"]];
  var QUIZ = [["Which is the largest planet in our solar system?", "Jupiter", "Saturn", "Neptune", "Earth"], ["How many legs does a spider have?", "8", "6", "10", "12"], ["What is the capital of Australia?", "Canberra", "Sydney", "Melbourne", "Perth"], ["What is the chemical symbol for gold?", "Au", "Ag", "Go", "Gd"], ["Which is the fastest land animal?", "Cheetah", "Lion", "Greyhound", "Zebra"], ["Which is the largest ocean?", "Pacific", "Atlantic", "Indian", "Arctic"], ["In what year did people first land on the Moon?", "1969", "1965", "1972", "1959"], ["What is the hardest natural substance?", "Diamond", "Granite", "Quartz", "Iron"], ["How many strings does a standard guitar have?", "6", "4", "5", "7"], ["Which country gave the Statue of Liberty to the USA?", "France", "Britain", "Spain", "Italy"], ["What is the smallest prime number?", "2", "1", "0", "3"], ["Which planet is known as the Red Planet?", "Mars", "Venus", "Mercury", "Jupiter"], ["What is the tallest mountain above sea level?", "Everest", "K2", "Kilimanjaro", "Denali"], ["How many bones are in the adult human body?", "206", "186", "226", "306"], ["What gas do plants take in from the air?", "Carbon dioxide", "Oxygen", "Nitrogen", "Helium"], ["What is the currency of Japan?", "Yen", "Won", "Yuan", "Ringgit"], ["Who painted the Mona Lisa?", "Leonardo da Vinci", "Michelangelo", "Raphael", "Picasso"], ["How many minutes are in a full day?", "1,440", "1,240", "1,640", "960"], ["What is the largest animal alive today?", "Blue whale", "African elephant", "Giraffe", "Orca"], ["Which instrument has 88 keys?", "Piano", "Organ", "Accordion", "Harp"], ["At what temperature does water freeze in Fahrenheit?", "32", "0", "100", "212"], ["How many sides does a hexagon have?", "6", "5", "7", "8"], ["What is the main ingredient in guacamole?", "Avocado", "Peas", "Lime", "Cucumber"], ["How many colors are in a rainbow?", "7", "5", "6", "8"], ["What is the square root of 144?", "12", "14", "11", "16"], ["Which is the largest hot desert in the world?", "Sahara", "Gobi", "Kalahari", "Mojave"], ["In which sport do you slam dunk?", "Basketball", "Volleyball", "Tennis", "Handball"], ["What is the capital of Canada?", "Ottawa", "Toronto", "Vancouver", "Montreal"], ["Which metal is liquid at room temperature?", "Mercury", "Lead", "Tin", "Zinc"], ["How many continents are there?", "7", "5", "6", "8"], ["Which bird can fly backwards?", "Hummingbird", "Swift", "Kingfisher", "Sparrow"], ["Who wrote Romeo and Juliet?", "William Shakespeare", "Charles Dickens", "Jane Austen", "Geoffrey Chaucer"], ["Which is the smallest planet in our solar system?", "Mercury", "Mars", "Venus", "Neptune"], ["How many players does a soccer team have on the field?", "11", "9", "10", "12"], ["Which planet has the biggest rings?", "Saturn", "Uranus", "Jupiter", "Mars"], ["How many hearts does an octopus have?", "3", "1", "2", "8"], ["What do bees make?", "Honey", "Syrup", "Wax paper", "Jam"], ["Which shape has three sides?", "Triangle", "Square", "Pentagon", "Circle"]];
  var LIKELY = ["laugh at their own joke before finishing it", "get lost in their own town", "eat food that fell on the floor", "fall asleep at a party", "send a text to the wrong person", "trip over nothing at all", "cry at a cartoon", "survive a zombie apocalypse", "go first in a horror movie", "forget their own birthday", "talk their way out of a speeding ticket", "blame a fart on the dog", "become famous for something stupid", "spend all their money in one day", "get banned from an all-you-can-eat buffet", "argue with a robot vacuum", "wear the same socks three days in a row", "start dancing when there is no music", "lose their phone while holding it", "join a cult by accident", "eat the last slice and deny it", "be late to their own wedding", "win a hot dog eating contest", "get stuck in a child's swing", "pee in the pool", "laugh at the worst possible moment", "take a selfie during an emergency", 'reply "you too" when the waiter says enjoy your meal', "get into a fight with a goose", "still be in their pajamas at 3 in the afternoon"];
  var Words = class {
    constructor(api, mode) {
      this.api = api;
      this.mode = mode;
      this.M = MODES[mode];
      this.ps = api.players.filter((p) => !p.local);
      this.ps.forEach((p) => {
        p.w = { pts: 0, add: 0 };
      });
      this.t = 0;
      this.k = 0;
      this.q = [];
      this.ans = {};
      this.ph = { type: "msg", title: this.M.name, sub: "Phones at the ready" };
      if (this.ps.length < this.M.min) this.q.push(() => this.msg("This game needs " + this.M.min + " phones", "Join with more phones from the home screen, then start it again.", 7));
      else this["plan_" + mode]();
      this.q.push(() => api.end(this.ps.length ? rank(this.ps, (p) => p.w.pts, (p) => p.w.pts + " points") : api.players.map((p) => ({ p, label: "Needs phones" })), this.M.name + " results"));
    }
    start() {
      this.next();
    }
    next() {
      const f = this.q.shift();
      if (f) f();
    }
    set(ph) {
      this.ph = ph;
      ph.max = ph.t;
      this.k++;
      this.api.layout();
    }
    msg(title, sub, secs) {
      this.set({ type: "msg", title, sub, t: secs });
    }
    scores(secs, label) {
      this.set({ type: "scores", t: secs, label: label || "Scores" });
    }
    update(dt) {
      this.t += dt;
      const ph = this.ph;
      if (ph.t == null) return;
      ph.t -= dt;
      if (ph.t <= 0 && !ph.over) {
        ph.over = true;
        if (ph.end) ph.end();
        else this.next();
      }
    }
    // everyone types: jobs maps a player id to the prompts they must answer; answers land in this.ans[key][id]
    write(jobs, secs, label, show) {
      this.set({ type: "write", t: secs, jobs, label, show });
    }
    // everyone picks: opts are { text, by, truth }, voters choose from the ones they did not write
    vote(cfg) {
      const ph = Object.assign({ type: "vote", t: cfg.secs || 18, votes: {}, at: {}, map: {} }, cfg);
      ph.voters.forEach((p) => {
        const m = [];
        ph.opts.forEach((o, i) => {
          if (cfg.own || o.by !== p && !(o.also && o.also.indexOf(p) >= 0)) m.push(i);
        });
        if (m.length) ph.map[p.id] = m;
      });
      ph.end = () => {
        ph.type = "reveal";
        ph.over = false;
        ph.t = ph.max = cfg.show || 5.5;
        ph.end = null;
        ph.opts.forEach((o, i) => {
          o.votes = this.ps.filter((p) => ph.votes[p.id] === i);
          o.pts = 0;
        });
        this.ps.forEach((p) => {
          p.w.add = 0;
        });
        cfg.score(ph);
        this.ps.forEach((p) => {
          p.w.pts += p.w.add;
        });
        this.k++;
        this.api.layout();
        this.api.sfx.coin();
      };
      this.set(ph);
      if (!Object.keys(ph.map).length) ph.t = 0.5;
    }
    layout(p) {
      const ph = this.ph, T = this.M.name, note = (s) => ({ l: "note", o: { title: T, text: s, k: this.k } });
      if (!p.w) return note("This one is played on phones. Watch the TV.");
      if (ph.type === "write") {
        const j = (ph.jobs[p.id] || [])[0];
        return j ? { l: "write", o: { title: T, prompt: j.text, k: this.k + ":" + j.key, r: j.r | 0, max: 60, ph: j.ph || "Type your answer" } } : note("Answer sent. Watch the TV.");
      }
      if (ph.type === "vote") {
        const mine = ph.map[p.id];
        return mine && ph.votes[p.id] == null ? { l: "pick", o: { title: T, prompt: ph.ask || ph.prompt, opts: mine.map((i) => ph.opts[i].text), k: this.k } } : note(mine ? "Vote sent. Watch the TV." : "Your answer is up. Watch the TV.");
      }
      return note(ph.type === "reveal" && p.w.add ? "+" + p.w.add + " points" : "Watch the TV");
    }
    input(p, m) {
      const ph = this.ph;
      if (!p.w) return;
      if (ph.type === "write" && m.t === "w") {
        const list = ph.jobs[p.id], j = list && list[0];
        if (!j || m.k !== this.k + ":" + j.key) return;
        const v = String(m.v || "").replace(/\s+/g, " ").trim().slice(0, 60);
        if (!v) return;
        if (j.bad && j.bad(v)) {
          j.r = (j.r | 0) + 1;
          this.api.tell(p, "That is the real answer. Make up a fake one.");
          this.api.layout(p);
          return;
        }
        (this.ans[j.key] || (this.ans[j.key] = {}))[p.id] = v;
        list.shift();
        this.api.sfx.ok();
        this.api.layout(p);
        if (this.ps.every((q2) => !(ph.jobs[q2.id] || []).length)) ph.t = Math.min(ph.t, 0.8);
      } else if (ph.type === "vote" && m.t === "q") {
        const mine = ph.map[p.id];
        if (!mine || ph.votes[p.id] != null || m.k !== this.k || mine[m.i] == null) return;
        ph.votes[p.id] = mine[m.i];
        ph.at[p.id] = ph.max - ph.t;
        this.api.sfx.move();
        this.api.layout(p);
        if (Object.keys(ph.map).every((id) => ph.votes[id] != null)) ph.t = Math.min(ph.t, 0.6);
      }
    }
    plan_punch() {
      const n = this.ps.length, rounds = (this.api.opt || {}).len === 1 ? 1 : 2, pool = shuffle(PUNCH.slice());
      for (let r = 1; r <= rounds; r++) {
        const order = shuffle(this.ps.slice()), keys = order.map((_, j) => "r" + r + "p" + j), texts = keys.map(() => pool.pop());
        this.q.push(() => {
          const jobs = {};
          order.forEach((p, j) => {
            const b = (j + n - 1) % n;
            jobs[p.id] = [{ text: texts[j], key: keys[j] }, { text: texts[b], key: keys[b] }];
          });
          this.write(jobs, 85, "Round " + r + " of " + rounds, "Two prompts are on your phone. Make the room laugh.");
        });
        keys.forEach((key, j) => this.q.push(() => {
          const a = order[j], b = order[(j + 1) % n], A = this.ans[key] || {}, opts = shuffle([a, b].map((p) => ({ text: A[p.id] || "(no answer)", by: p, blank: !A[p.id] }))), dud = opts[0].blank || opts[1].blank;
          this.vote({ prompt: texts[j], opts, voters: dud ? [] : this.ps.filter((p) => p !== a && p !== b), label: "Round " + r + ": prompt " + (j + 1) + " of " + n, secs: 20, score: (ph) => {
            const tot = ph.opts[0].votes.length + ph.opts[1].votes.length;
            ph.opts.forEach((o, i) => {
              const other = ph.opts[1 - i];
              if (o.blank) return;
              o.pts = (other.blank ? Math.max(1, n - 2) : o.votes.length) * 100 * r;
              if (!other.blank && tot > 1 && o.votes.length === tot) {
                o.pts += 100 * r;
                o.tag = "Clean sweep";
              }
              o.by.w.add += o.pts;
            });
          } });
        }));
        this.q.push(() => this.scores(5.5, r < rounds ? "After round " + r : "Before the final"));
      }
      const fin = shuffle(FINAL.slice())[0];
      this.q.push(() => {
        const jobs = {};
        this.ps.forEach((p) => {
          jobs[p.id] = [{ text: fin, key: "final" }];
        });
        this.write(jobs, 60, "The final", fin);
      });
      this.q.push(() => {
        const A = this.ans.final || {}, opts = shuffle(this.ps.filter((p) => A[p.id]).map((p) => ({ text: A[p.id], by: p })));
        if (opts.length < 2) return this.next();
        this.vote({ prompt: fin, opts, voters: this.ps, label: "The final: vote for your favorite", secs: 25, show: 7.5, score: (ph) => ph.opts.forEach((o) => {
          o.pts = o.votes.length * 300;
          o.by.w.add += o.pts;
        }) });
      });
    }
    plan_fib() {
      const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
      shuffle(FIBS.slice()).slice(0, 5).forEach((f, r) => {
        const key = "f" + r, lab = "Question " + (r + 1) + " of 5";
        this.q.push(() => {
          const jobs = {};
          this.ps.forEach((p) => {
            jobs[p.id] = [{ text: f[0], key, ph: "Write a convincing lie", bad: (v) => norm(v) === norm(f[1]) }];
          });
          this.write(jobs, 50, lab, f[0]);
        });
        this.q.push(() => {
          const A = this.ans[key] || {}, seen = {}, opts = [{ text: f[1].toUpperCase(), truth: true }];
          this.ps.forEach((p) => {
            const v = A[p.id];
            if (!v) return;
            const kk = norm(v);
            if (seen[kk]) seen[kk].also.push(p);
            else opts.push(seen[kk] = { text: v.toUpperCase(), by: p, also: [] });
          });
          this.vote({ prompt: f[0], ask: "Which one is true?", opts: shuffle(opts), voters: this.ps, label: lab + ": find the truth", secs: 22, show: 7.5, score: (ph) => ph.opts.forEach((o) => {
            if (o.truth) o.votes.forEach((p) => {
              p.w.add += 200;
            });
            else {
              o.pts = o.votes.length * 100;
              [o.by].concat(o.also).forEach((p) => {
                p.w.add += o.pts;
              });
            }
          }) });
        });
      });
      this.q.push(() => this.scores(5));
    }
    plan_quiz() {
      shuffle(QUIZ.slice()).slice(0, 8).forEach((qz, r) => this.q.push(() => {
        this.vote({ prompt: qz[0], opts: shuffle(qz.slice(1).map((s, i) => ({ text: s, truth: i === 0 }))), voters: this.ps, own: true, label: "Question " + (r + 1) + " of 8", secs: 14, show: 4.5, score: (ph) => {
          ph.opts.filter((x) => x.truth)[0].votes.forEach((p) => {
            p.w.add += 100 + Math.round(100 * clamp(1 - ph.at[p.id] / 14, 0, 1));
          });
        } });
      }));
      this.q.push(() => this.scores(5));
    }
    plan_likely() {
      shuffle(LIKELY.slice()).slice(0, 8).forEach((s, r) => this.q.push(() => {
        this.vote({ prompt: "Who is most likely to " + s + "?", opts: this.ps.map((p) => ({ text: p.name, who: p })), voters: this.ps, own: true, label: "Round " + (r + 1) + " of 8", secs: 16, show: 5.5, score: (ph) => {
          const top = Math.max.apply(null, ph.opts.map((o) => o.votes.length));
          ph.opts.forEach((o) => {
            if (top > 0 && o.votes.length === top) {
              o.win = true;
              o.tag = "The room has spoken";
              o.votes.forEach((p) => {
                p.w.add += 100;
              });
            }
          });
        } });
      }));
      this.q.push(() => this.scores(5));
    }
    card(g2, s, y, h, size) {
      fillRR(g2, 170, y + 10, W - 340, h, 40, "rgba(12,10,34,0.35)");
      fillRR(g2, 170, y, W - 340, h, 40, CREAM);
      const lines = Math.max(1, Math.ceil(textW(g2, s, size, 700) / (W - 480)));
      wrapText(g2, s, W / 2, y + h / 2 - (lines - 1) * size * 0.6 + 2, W - 440, size, size * 1.2, INK, "center", 700);
    }
    draw(g2) {
      const ph = this.ph, M = this.M, t = this.t;
      g2.drawImage(stageBg("wd" + this.mode, M.c1, M.c2), 0, 0, W, H);
      for (let i = 0; i < 12; i++) circle(g2, (i * 173 + t * 20 * (1 + i % 3)) % (W + 240) - 120, i * 211 % H + Math.sin(t * 0.7 + i) * 30, 40 + i % 4 * 26, "rgba(255,255,255,0.05)");
      const tw = textW(g2, M.name, 40, 700);
      fillRR(g2, 60, 36, tw + 64, 76, 38, "rgba(12,10,34,0.62)");
      text(g2, M.name, 92, 76, 40, SUN, "left", 700);
      if (ph.label) text(g2, ph.label, W - 80, 76, 34, CREAM, "right", 700);
      if (ph.max > 1 && (ph.type === "write" || ph.type === "vote")) {
        fillRR(g2, 60, 1036, W - 120, 16, 8, "rgba(12,10,34,0.5)");
        fillRR(g2, 60, 1036, Math.max(16, (W - 120) * clamp(ph.t / ph.max, 0, 1)), 16, 8, ph.t < 6 ? "#ff5d73" : SUN);
      }
      if (ph.type === "msg") {
        text(g2, ph.title, W / 2, 460, 96, CREAM, "center", 700);
        if (ph.sub) wrapText(g2, ph.sub, W / 2, 580, 1300, 40, 52, "rgba(255,247,230,0.85)", "center", 500);
      } else if (ph.type === "write") {
        this.card(g2, ph.show, 180, 260, 54);
        const n = this.ps.length, sp = Math.min(230, 1560 / n), x0 = W / 2 - (n - 1) * sp / 2;
        this.ps.forEach((p, i) => {
          const done = !(ph.jobs[p.id] || []).length, x = x0 + i * sp;
          drawBean(g2, x, 800 - (done ? Math.abs(Math.sin(t * 4 + i)) * 28 : 0), 170, pcolor(p), p.face, { mood: done ? "happy" : void 0 });
          textFit(g2, p.name, x, 846, sp - 24, 30, CREAM, "center", 700);
          fillRR(g2, x - 76, 878, 152, 46, 23, done ? "#19b38a" : "rgba(12,10,34,0.55)");
          text(g2, done ? "Done" : p.connected === false ? "Away" : "Writing" + "...".slice(0, 1 + Math.floor(t * 2 + i) % 3), x, 902, 24, CREAM, "center", 700);
        });
      } else if (ph.type === "vote" || ph.type === "reveal") {
        const rev = ph.type === "reveal", n = ph.opts.length, cols = n <= 6 ? 2 : 3, rows = Math.ceil(n / cols), cw = (W - 200 - (cols - 1) * 24) / cols, chh = Math.min(300, (620 - (rows - 1) * 20) / rows), top = 390;
        this.card(g2, ph.prompt, 130, 200, 46);
        if (!rev) {
          const need = Object.keys(ph.map).length, got = Object.keys(ph.votes).length;
          if (need) text(g2, "Vote on your phone: " + got + " of " + need + " in", W / 2, 362, 28, "rgba(255,247,230,0.85)", "center", 700);
        }
        let best = 0;
        if (rev) ph.opts.forEach((o) => {
          best = Math.max(best, o.pts);
        });
        ph.opts.forEach((o, i) => {
          const cx = 100 + i % cols * (cw + 24), cy = top + Math.floor(i / cols) * (chh + 20), good = rev && o.truth, win = rev && (good || o.win || best > 0 && o.pts === best), fs = chh > 210 ? 44 : chh > 150 ? 36 : 28;
          fillRR(g2, cx, cy + 8, cw, chh, 30, "rgba(12,10,34,0.3)");
          fillRR(g2, cx, cy, cw, chh, 30, rev && this.mode === "quiz" && !good ? "rgba(255,247,230,0.5)" : CREAM);
          if (win) strokeRR(g2, cx, cy, cw, chh, 30, good ? "#19b38a" : SUN, 10);
          if (o.who) beanBadge(g2, cx + 70, cy + chh / 2 - (rev ? 20 : 0), Math.min(44, chh * 0.3), o.who);
          wrapText(g2, o.text, cx + cw / 2 + (o.who ? 30 : 0), cy + (rev ? chh * 0.36 : chh / 2), cw - (o.who ? 220 : 70), fs, fs * 1.18, INK, "center", 700);
          if (rev) {
            const fy = cy + chh - 38;
            let x = cx + 28;
            if (good) {
              fillRR(g2, x, fy - 22, 150, 44, 22, "#19b38a");
              text(g2, "The truth", x + 75, fy + 1, 24, "#ffffff", "center", 700);
              x += 166;
            }
            if (o.by) {
              beanBadge(g2, x + 20, fy, 20, o.by);
              textFit(g2, o.by.name + (o.also && o.also.length ? " +" + o.also.length : ""), x + 50, fy + 1, cw * 0.3, 26, INK, "left", 700);
            }
            const px2 = cx + cw - 28 - (o.pts ? textW(g2, "+" + o.pts, 34, 700) + 18 : 0);
            o.votes.forEach((p, j) => beanBadge(g2, px2 - 20 - j * 44, fy, 19, p));
            if (o.pts) text(g2, "+" + o.pts, cx + cw - 28, fy + 1, 34, "#c2185b", "right", 700);
            if (o.tag) {
              fillRR(g2, cx + cw - 270, cy - 22, 250, 44, 22, SUN);
              text(g2, o.tag, cx + cw - 145, cy + 1, 22, INK, "center", 700);
            }
          }
        });
      } else if (ph.type === "scores") {
        const list = this.ps.slice().sort((a, b) => b.w.pts - a.w.pts), mx = Math.max(1, list[0].w.pts), rh = Math.min(100, 760 / list.length), bh2 = rh - 16;
        text(g2, ph.label, W / 2, 190, 68, CREAM, "center", 700);
        list.forEach((p, i) => {
          const y = 280 + i * rh;
          beanBadge(g2, 420, y + bh2 / 2, bh2 * 0.46, p);
          textFit(g2, p.name, 470, y + bh2 / 2 + 1, 300, 36, CREAM, "left", 700);
          fillRR(g2, 790, y, 760, bh2, bh2 / 2, "rgba(12,10,34,0.5)");
          fillRR(g2, 790, y, Math.max(bh2, 760 * p.w.pts / mx * clamp((ph.max - ph.t) * 1.5, 0, 1)), bh2, bh2 / 2, pcolor(p));
          text(g2, String(p.w.pts), 1590, y + bh2 / 2 + 1, 38, CREAM, "left", 700);
        });
      }
    }
  };
  function cover(g2, w, h, t, mode) {
    const M = MODES[mode];
    g2.fillStyle = M.c1;
    g2.fillRect(0, 0, w, h);
    g2.fillStyle = M.c2;
    g2.globalAlpha = 0.55;
    g2.fillRect(0, h * 0.5, w, h * 0.5);
    g2.globalAlpha = 1;
    const bw2 = w * 0.46, bh2 = h * 0.42, bx = w * 0.5 - bw2 / 2, by = h * 0.1 + Math.sin(t * 2.2) * h * 0.02;
    fillRR(g2, bx, by, bw2, bh2, h * 0.09, CREAM);
    g2.fillStyle = CREAM;
    g2.beginPath();
    g2.moveTo(bx + bw2 * 0.3, by + bh2 - 2);
    g2.lineTo(bx + bw2 * 0.22, by + bh2 + h * 0.11);
    g2.lineTo(bx + bw2 * 0.48, by + bh2 - 2);
    g2.fill();
    textFit(g2, M.sym, w / 2, by + bh2 / 2 + 2, bw2 - 30, h * 0.26, M.c2, "center", 700);
    [[0.2, 0], [0.8, 3]].forEach((q2, i) => drawBean(g2, w * q2[0], h * 0.98 - Math.abs(Math.sin(t * 3 + i * 2)) * h * 0.05, h * 0.42, COLORS[(q2[1] + mode.length) % 8], i + 2, { mood: i ? "happy" : void 0 }));
  }
  var def = (id, mode, blurb, howto, options) => ({ id, name: MODES[mode].name, blurb, min: MODES[mode].min, max: 8, kind: "word", howto, options, cover: (g2, w, h, t) => cover(g2, w, h, t, mode), create: (api) => new Words(api, mode) });
  var words_default = [
    def("punch", "punch", "Everyone answers silly prompts on their phone, then the room votes for the funniest. Needs 3 or more phones.", [["tap", "Type a funny answer to each prompt on your phone"], ["tap", "Two answers go head to head and everyone else votes"], ["tap", "Win the vote for points. Sweep it for a bonus."]], [{ id: "len", name: "Length", choices: ["Two rounds and a final", "One round and a final"] }]),
    def("fib", "fib", "A weird fact with a blank. Write a lie that sounds true, then find the real answer among the fakes.", [["tap", "Type a fake answer that could fool people"], ["tap", "Then pick the answer you think is real"], ["tap", "Points for finding the truth and for every player you fool"]]),
    def("quiz", "quiz", "Eight quick questions with four answers each. Faster right answers score more.", [["tap", "Tap the right answer on your phone"], ["tap", "The faster you are, the more it scores"]]),
    def("likely", "likely", "Who in the room is most likely to do it? Vote for a player and score when you agree with the room.", [["tap", "Tap the player who fits best"], ["tap", "Score when you vote with the most popular pick"]])
  ];

  // src/screen/games/index.js
  var GAMES = [kart_default].concat(words_default, [bowling_default, tennis_default, golf_default, boxing_default, sumo_default, paint_default, coins_default, flap_default, tug_default, trail_default, target_default, dash_default, quickdraw_default, copycat_default]);
  var CUSTOM = {
    id: "custom",
    name: "Customize",
    link: "custom.html",
    blurb: "Rename the drivers and tracks, change colors, stats and race rules, or drop in your own 3D kart models.",
    min: 1,
    max: 8,
    kind: "mode",
    cover(g2, w, h, t) {
      g2.fillStyle = "#2E236C";
      g2.fillRect(0, 0, w, h);
      const cs = ["#FF5D73", "#FFD23F", "#45C4FF"];
      for (let i = 0; i < 3; i++) {
        const y = h * (0.28 + i * 0.22), x = w * (0.5 + 0.3 * Math.sin(t * 1.4 + i * 2));
        g2.fillStyle = "rgba(255,255,255,0.18)";
        g2.fillRect(w * 0.14, y - h * 0.025, w * 0.72, h * 0.05);
        g2.fillStyle = cs[i];
        g2.beginPath();
        g2.arc(Math.max(w * 0.18, Math.min(w * 0.82, x)), y, h * 0.07, 0, 7);
        g2.fill();
      }
    },
    create() {
      return { layout: () => ({ l: "wait", o: {} }), update() {
      }, draw() {
      }, input() {
      } };
    }
  };
  var PARTY = {
    id: "party",
    name: "Party Mode",
    blurb: "Five quick games in a row. Points add up, and one bean takes the crown.",
    min: 1,
    max: 8,
    kind: "mode",
    cover(g2, w, h, t) {
      g2.fillStyle = "#4C3FE0";
      g2.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) {
        const x = (i * 97 + t * 30 * (1 + i % 3)) % (w + 60) - 30, y = (i * 53 + t * 46) % (h + 40) - 20;
        g2.fillStyle = COLORS[i % 8];
        g2.save();
        g2.translate(x, y);
        g2.rotate(t * 2 + i);
        g2.fillRect(-h * 0.02, -h * 8e-3, h * 0.04, h * 0.016);
        g2.restore();
      }
      star(g2, w * 0.5, h * 0.3, h * 0.16 + Math.sin(t * 4) * h * 0.01, "#FFD23F");
      const cs = [0, 1, 2, 4];
      for (let i = 0; i < 4; i++) drawBean(g2, w * (0.2 + i * 0.2), h * 0.96 - Math.abs(Math.sin(t * 5 + i * 1.3)) * h * 0.09, h * 0.4, COLORS[cs[i]], i + 1, { mood: i === 1 ? "happy" : void 0, arms: [-2.2, -0.9] });
    }
  };

  // src/screen/ui/home.js
  var import_qrcode_generator = __toESM(require_qrcode(), 1);
  function drawBackdrop(g2, t) {
    const bg = sprite("backdrop", 480, 270, (k, w, h) => {
      k.fillStyle = vgrad(k, 0, h, [0, "#1C1850", 0.55, INK, 1, "#120F30"]);
      k.fillRect(0, 0, w, h);
      const blob = (x, y, r, c) => {
        const gr = k.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, c);
        gr.addColorStop(1, "rgba(0,0,0,0)");
        k.fillStyle = gr;
        k.fillRect(x - r, y - r, r * 2, r * 2);
      };
      blob(70, 40, 190, "rgba(98,84,214,0.38)");
      blob(430, 250, 220, "rgba(255,93,115,0.16)");
      blob(300, 20, 150, "rgba(69,196,249,0.13)");
    });
    g2.drawImage(bg, 0, 0, W, H);
    for (let i = 0; i < 7; i++) {
      const x = (i * 293 + t * (8 + i * 2)) % (W + 200) - 100, y = 120 + i * 167 % 860 + Math.sin(t * 0.3 + i) * 26;
      g2.globalAlpha = 0.07;
      g2.fillStyle = COLORS[i % 8];
      if (i % 3 === 0) {
        g2.beginPath();
        g2.arc(x, y, 26 + i * 3, 0, TAU);
        g2.fill();
      } else if (i % 3 === 1) {
        g2.fillRect(x - 22, y - 22, 44, 44);
      } else {
        star(g2, x, y, 30, COLORS[i % 8]);
      }
    }
    g2.globalAlpha = 1;
  }
  function drawLogo(g2, x, y, s) {
    g2.fillStyle = CREAM;
    g2.beginPath();
    g2.moveTo(x, y + s * 0.5);
    g2.lineTo(x + s * 0.5, y);
    g2.lineTo(x + s, y + s * 0.5);
    g2.closePath();
    g2.fill();
    fillRR(g2, x + s * 0.1, y + s * 0.44, s * 0.8, s * 0.56, s * 0.1, CREAM);
    g2.fillStyle = "#4C3FE0";
    g2.fillRect(x + s * 0.24, y + s * 0.68, s * 0.2, s * 0.07);
    g2.fillRect(x + s * 0.305, y + s * 0.615, s * 0.07, s * 0.2);
    circle(g2, x + s * 0.64, y + s * 0.66, s * 0.065, "#FF5D73");
    circle(g2, x + s * 0.74, y + s * 0.78, s * 0.05, "#4C3FE0");
    text(g2, "Homebase", x + s * 1.3, y + s * 0.56, s * 0.78, CREAM, "left", 700);
  }
  function joinUrl() {
    return location.href.split(/[?#]/)[0].replace(/[^/]*$/, "") + "pad.html?room=" + net.room;
  }
  function qrSprite(url) {
    return sprite("qr:" + url, 330, 330, (k) => {
      const q2 = (0, import_qrcode_generator.default)(0, "M");
      q2.addData(url);
      q2.make();
      const n = q2.getModuleCount(), m = 330 / (n + 4);
      k.fillStyle = "#fff";
      k.fillRect(0, 0, 330, 330);
      k.fillStyle = "#17153B";
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q2.isDark(r, c)) k.fillRect(Math.floor((c + 2) * m), Math.floor((r + 2) * m), Math.ceil(m), Math.ceil(m));
    });
  }
  function drawTicket(g2, x, y, w, h, compact) {
    panel(g2, x, y, w, h, 30, PLUM);
    const qs = h - 40;
    if (net.status === "ready") {
      fillRR(g2, x + 20, y + 20, qs, qs, 14, "#fff");
      g2.drawImage(qrSprite(joinUrl()), x + 24, y + 24, qs - 8, qs - 8);
      const tx = x + qs + 44, tw = w - qs - 64;
      text(g2, "Scan to join", tx, y + h * 0.2, compact ? 26 : 30, rgba(CREAM, 0.75), "left", 500);
      textFit(g2, net.room, tx, y + h * 0.5, tw, compact ? 70 : 92, SUN, "left", 700);
      text(g2, "or type this code", tx, y + h * 0.8, compact ? 22 : 26, rgba(CREAM, 0.6), "left", 500);
    } else {
      const msg = net.status === "unsupported" ? "This browser cannot link phones" : net.status === "reconnecting" ? "Reconnecting to the internet" : "Getting a join code";
      textFit(g2, msg, x + w / 2, y + h * 0.42, w - 50, 34, CREAM, "center", 700);
      textFit(g2, net.status === "unsupported" ? "You can still play with the TV remote" : "One moment", x + w / 2, y + h * 0.66, w - 50, 26, rgba(CREAM, 0.65), "center", 500);
    }
  }
  function drawPlayers(g2, x, y, w, h, t) {
    panel(g2, x, y, w, h, 30, PLUM);
    const list = P.list;
    text(g2, list.length ? "Players" : "No players yet", x + 32, y + 46, 34, CREAM, "left", 700);
    if (!list.length) {
      wrapText(g2, "Scan the code with a phone camera to join. Up to 8 can play.", x + 32, y + 110, w - 64, 28, 38, rgba(CREAM, 0.7), "left", 500);
      wrapText(g2, IS_PC ? "No phone handy? The keyboard works too: arrows and Enter." : "No phone handy? The TV remote arrows and OK work too.", x + 32, y + 250, w - 64, 26, 36, rgba(CREAM, 0.5), "left", 500);
      return;
    }
    const rowH = Math.min(58, (h - 90) / Math.max(4, list.length));
    list.forEach((p, i) => {
      const ry = y + 86 + i * rowH + rowH / 2, off = !p.connected;
      g2.globalAlpha = off ? 0.45 : 1;
      beanBadge(g2, x + 54, ry, rowH * 0.42, p, { blink: Math.sin(t * 1.3 + i * 2) > 0.985 ? 1 : 0 });
      textFit(g2, p.name, x + 96, ry + 2, w - 220, 30, CREAM, "left", 700);
      g2.globalAlpha = 1;
      if (p.id === P.hostId) {
        g2.fillStyle = SUN;
        const cx = x + w - 52, cy = ry + 10, s = 13;
        g2.beginPath();
        g2.moveTo(cx - s, cy);
        g2.lineTo(cx - s, cy - s * 0.9);
        g2.lineTo(cx - s * 0.45, cy - s * 0.4);
        g2.lineTo(cx, cy - s * 1.15);
        g2.lineTo(cx + s * 0.45, cy - s * 0.4);
        g2.lineTo(cx + s, cy - s * 0.9);
        g2.lineTo(cx + s, cy);
        g2.closePath();
        g2.fill();
      }
      if (off) text(g2, "reconnecting", x + w - 80, ry + 2, 22, "#FFB36B", "right", 500);
      else if (p.away) text(g2, "away", x + w - 80, ry + 2, 22, rgba(CREAM, 0.5), "right", 500);
    });
  }
  function coverSprite(def2, w, h) {
    return sprite("cover:" + def2.id + ":" + w, w, h, (k, cw, ch) => {
      k.save();
      def2.cover(k, cw, ch, 0);
      k.restore();
    });
  }
  var KIND = { race: "Racing", sport: "Sports", party: "Party game", word: "Phone game", mode: "Party mode" };
  var playersLabel = (d) => d.min === d.max ? d.min + " players" : d.min + " to " + d.max + " players";
  var GX = 90;
  var GY2 = 150;
  var CW = 298;
  var CH = 172;
  var GAP = 18;
  var COLS = 4;
  function cardRect(i, S3) {
    return { x: GX + i % COLS * (CW + GAP), y: GY2 + Math.floor(i / COLS) * (CH + GAP) - (S3.railX || 0), w: CW, h: CH };
  }
  function drawHome(g2, S3) {
    const t = S3.t, defs = S3.cards, f = S3.focus, def2 = defs[f];
    drawBackdrop(g2, t);
    drawLogo(g2, 90, 44, 84);
    drawTicket(g2, 1390, 36, 440, 200);
    drawPlayers(g2, 1390, 262, 440, 494, t);
    const rows = Math.ceil(defs.length / COLS), first = clamp(Math.floor(f / COLS) - 2, 0, Math.max(0, rows - 4));
    S3.railX += (first * (CH + GAP) - S3.railX) * Math.min(1, S3.dt * 10);
    if (S3.popF !== f) {
      S3.popF = f;
      S3.popT = t;
    }
    const pop = 1 - Math.pow(1 - clamp((t - S3.popT) * 7, 0, 1), 3);
    const tile = (i) => {
      const d = defs[i], on2 = i === f, r = cardRect(i, S3), k = on2 ? 1 + 0.08 * pop : 1, w = r.w * k, h = r.h * k, px2 = r.x - (w - r.w) / 2, py2 = r.y - (h - r.h) / 2 - (on2 ? 6 * pop : 0);
      if (py2 > 930 || py2 + h < 120) return;
      softShadow(g2, px2, py2, w, h, on2 ? 0.5 : 0.25);
      g2.save();
      rr(g2, px2, py2, w, h, 26);
      g2.clip();
      if (on2) {
        g2.save();
        g2.translate(px2, py2);
        d.cover(g2, w, h, t);
        g2.restore();
      } else g2.drawImage(coverSprite(d, 596, 344), px2, py2, w, h);
      g2.fillStyle = "rgba(12,10,34,0.8)";
      g2.fillRect(px2, py2 + h - 48 * k, w, 48 * k);
      textFit(g2, d.name, px2 + w / 2, py2 + h - 23 * k, w - 24, 26 * k, CREAM, "center", 700);
      g2.restore();
      const lab = KIND[d.kind] || "Game", lw = textW(g2, lab, 18, 700) + 24;
      fillRR(g2, px2 + 12, py2 + 12, lw, 30, 15, d.kind === "mode" ? SUN : "rgba(12,10,34,0.74)");
      text(g2, lab, px2 + 12 + lw / 2, py2 + 28, 18, d.kind === "mode" ? INK : CREAM, "center", 700);
      if (on2) strokeRR(g2, px2 - 3, py2 - 3, w + 6, h + 6, 29, SUN, 7);
    };
    g2.save();
    if (rows > 4) {
      g2.beginPath();
      g2.rect(40, 126, 1320, 774);
      g2.clip();
    }
    for (let i = 0; i < defs.length; i++) if (i !== f) tile(i);
    tile(f);
    g2.restore();
    panel(g2, GX, 908, 1246, 106, 28, PLUM);
    textFit(g2, def2.name, GX + 32, 946, 520, 40, CREAM, "left", 700);
    let cx = GX + 32 + Math.min(520, textW(g2, def2.name, 40, 700)) + 22;
    const chip = (label, bg, fg) => {
      const w = textW(g2, label, 24, 700) + 36;
      fillRR(g2, cx, 924, w, 44, 22, bg);
      text(g2, label, cx + w / 2, 947, 24, fg, "center", 700);
      cx += w + 12;
    };
    chip(KIND[def2.kind] || "Game", SUN, INK);
    chip(playersLabel(def2), "rgba(12,10,34,0.72)", CREAM);
    textFit(g2, def2.blurb, GX + 32, 990, 1180, 26, rgba(CREAM, 0.82), "left", 500);
    panel(g2, 1390, 782, 440, 196, 30, PLUM);
    const h0 = host();
    const who = h0 && h0.connected ? h0.name + " is picking" : "Pick a game";
    textFit(g2, who, 1422, 832, 376, 34, CREAM, "left", 700);
    wrapText(g2, P.free ? "Anyone can choose. Press OK to play." : "Move with the D-pad, then press OK. Others can ask for control on their phone.", 1422, 884, 380, 25, 34, rgba(CREAM, 0.68), "left", 500);
    drawFooter(g2, S3);
  }
  function drawFooter(g2, S3) {
    if (audioLocked()) text(g2, "Sound is off until someone presses a key on the TV remote or keyboard", 90, 1040, 24, rgba(CREAM, 0.5), "left", 500);
    else if (IS_PC) text(g2, "Keyboard: arrows move, Enter is OK, Esc is back. F11 leaves full screen, Alt+F4 closes Homebase.", 90, 1040, 22, rgba(CREAM, 0.45), "left", 500);
    text(g2, "v3.7.0" + (S3.updateReady ? "  update ready" : ""), W - 90, 1040, 22, rgba(CREAM, 0.4), "right", 500);
  }
  function ctrlIcon(g2, kind, x, y, s) {
    const ph = (rot) => {
      g2.save();
      g2.translate(x, y);
      g2.rotate(rot || 0);
      fillRR(g2, -s * 0.22, -s * 0.38, s * 0.44, s * 0.76, s * 0.08, CREAM);
      fillRR(g2, -s * 0.17, -s * 0.31, s * 0.34, s * 0.56, s * 0.04, LILAC);
      g2.restore();
    };
    const arrow = (x1, y1, x2, y2) => {
      line(g2, x1, y1, x2, y2, SUN, s * 0.07);
      const a = Math.atan2(y2 - y1, x2 - x1), k = s * 0.14;
      g2.fillStyle = SUN;
      g2.beginPath();
      g2.moveTo(x2 + Math.cos(a) * k * 0.6, y2 + Math.sin(a) * k * 0.6);
      g2.lineTo(x2 + Math.cos(a + 2.5) * k, y2 + Math.sin(a + 2.5) * k);
      g2.lineTo(x2 + Math.cos(a - 2.5) * k, y2 + Math.sin(a - 2.5) * k);
      g2.fill();
    };
    if (kind === "tilt") {
      ph(-0.35);
      arrow(x - s * 0.42, y - s * 0.3, x - s * 0.5, y + s * 0.05);
      arrow(x + s * 0.42, y - s * 0.3, x + s * 0.5, y + s * 0.05);
    } else if (kind === "swing") {
      ph(0.5);
      g2.strokeStyle = SUN;
      g2.lineWidth = s * 0.07;
      g2.lineCap = "round";
      g2.beginPath();
      g2.arc(x - s * 0.05, y + s * 0.1, s * 0.5, -2.3, -0.9);
      g2.stroke();
    } else if (kind === "swipe") {
      ph(0);
      arrow(x, y + s * 0.18, x, y - s * 0.22);
    } else if (kind === "shake") {
      ph(-0.2);
      line(g2, x - s * 0.44, y - s * 0.2, x - s * 0.36, y, SUN, s * 0.06);
      line(g2, x + s * 0.44, y - s * 0.2, x + s * 0.36, y, SUN, s * 0.06);
      line(g2, x - s * 0.5, y + s * 0.1, x - s * 0.4, y + s * 0.26, SUN, s * 0.06);
      line(g2, x + s * 0.5, y + s * 0.1, x + s * 0.4, y + s * 0.26, SUN, s * 0.06);
    } else if (kind === "stick") {
      ph(0);
      circle(g2, x, y + s * 0.02, s * 0.11, SUN);
    } else if (kind === "hold") {
      ph(0);
      circle(g2, x, y + s * 0.02, s * 0.1, "#FF5D73");
    } else {
      ph(0);
      circle(g2, x, y + s * 0.02, s * 0.1, SUN);
    }
  }
  function drawIntro(g2, S3) {
    const def2 = S3.def, t = S3.t;
    drawBackdrop(g2, t);
    const hx = 90, hy = 70, hw = 860, hh = 520;
    softShadow(g2, hx, hy, hw, hh, 0.4);
    g2.save();
    rr(g2, hx, hy, hw, hh, 40);
    g2.clip();
    g2.translate(hx, hy);
    g2.save();
    def2.cover(g2, hw, hh, t);
    g2.restore();
    g2.restore();
    textFit(g2, def2.name, 1010, 130, 820, 104, CREAM, "left", 700);
    wrapText(g2, def2.blurb, 1012, 206, 820, 30, 38, rgba(CREAM, 0.8), "left", 500);
    (def2.howto || []).slice(0, 4).forEach((hrow, i) => {
      const y = 330 + i * 82;
      fillRR(g2, 1010, y - 34, 820, 68, 22, PLUM);
      ctrlIcon(g2, hrow[0], 1056, y, 62);
      textFit(g2, hrow[1], 1104, y + 2, 700, 31, CREAM, "left", 500);
    });
    (def2.options || []).forEach((o, i) => {
      const y = 330 + Math.min(4, (def2.howto || []).length) * 82 + 6 + i * 70, on2 = i === S3.optFocus && !S3.party, val = o.choices[(S3.opt[def2.id] || {})[o.id] || 0];
      fillRR(g2, 1010, y - 30, 820, 60, 30, on2 ? SUN : LILAC);
      text(g2, o.name, 1040, y + 2, 28, on2 ? INK : rgba(CREAM, 0.8), "left", 700);
      text(g2, "\u25C0", 1380, y + 2, 26, on2 ? INK : rgba(CREAM, 0.5), "center", 700);
      text(g2, "\u25B6", 1800, y + 2, 26, on2 ? INK : rgba(CREAM, 0.5), "center", 700);
      textFit(g2, val, 1590, y + 2, 360, 30, on2 ? INK : CREAM, "center", 700);
    });
    const ps = S3.playing, n = ps.length, spacing = Math.min(210, 1500 / Math.max(1, n)), x0 = W / 2 - (n - 1) * spacing / 2;
    ps.forEach((p, i) => {
      const x = x0 + i * spacing, bob = Math.abs(Math.sin(t * 3 + i)) * 10;
      drawBean(g2, x, 880 - bob, 180, COLORS[p.color], p.face, { crown: p.id === P.hostId, alpha: p.connected ? 1 : 0.4, blink: Math.sin(t * 1.1 + i * 3) > 0.98 ? 1 : 0 });
      textFit(g2, p.name, x, 916, spacing - 16, 30, CREAM, "center", 700);
    });
    if (S3.watchers.length) text(g2, S3.watchers.length + " watching this one (it takes " + def2.max + " players)", W / 2, 962, 26, rgba(CREAM, 0.6), "center", 500);
    const msg = S3.party ? "Round " + (S3.party.i + 1) + " of " + S3.party.queue.length + " starts in " + Math.max(1, Math.ceil(S3.autoT)) : "Press OK to start. Back returns to the games.";
    if (!S3.toasts.length) pill(g2, msg, W / 2, 1024, 32, SUN, INK, 40);
  }
  function drawCountdown(g2, S3) {
    const c = S3.count, n = Math.ceil(c), k = c - Math.floor(c);
    if (c <= 0) return;
    dimScreen(g2, 0.25);
    const label = n > 3 ? "" : String(n), s = 300 * (0.7 + ease.out(1 - k) * 0.3);
    if (label) {
      g2.globalAlpha = Math.min(1, k * 3);
      text(g2, label, W / 2, H / 2, s, SUN, "center", 700);
      g2.globalAlpha = 1;
    }
  }
  function drawPause(g2, S3) {
    dimScreen(g2, 0.6);
    const w = 760, h = 560, x = (W - w) / 2, y = (H - h) / 2;
    panel(g2, x, y, w, h, 40, PLUM);
    text(g2, "Paused", W / 2, y + 86, 76, CREAM, "center", 700);
    ["Keep playing", "Start over", "Back to the games"].forEach((label, i) => {
      const by = y + 170 + i * 118, on2 = S3.pauseFocus === i;
      fillRR(g2, x + 70, by, w - 140, 94, 30, on2 ? SUN : LILAC);
      text(g2, label, W / 2, by + 50, 42, on2 ? INK : CREAM, "center", 700);
    });
  }
  function drawWaiting(g2, S3) {
    const p = S3.waitFor;
    if (!p) return;
    dimScreen(g2, 0.55);
    const w = 900, h = 420, x = (W - w) / 2, y = (H - h) / 2;
    panel(g2, x, y, w, h, 40, PLUM);
    drawBean(g2, x + 150, y + 300, 200, COLORS[p.color], p.face, { mood: "sad", alpha: 0.7 });
    textFit(g2, p.name + " dropped out", x + 290, y + 120, w - 330, 54, CREAM, "left", 700);
    wrapText(g2, "Holding their seat and score. Carrying on without them in " + Math.ceil(S3.waitT) + " seconds, or press OK now.", x + 290, y + 200, w - 330, 32, 44, rgba(CREAM, 0.78), "left", 500);
  }
  function drawToasts(g2, S3) {
    let y = H - 104;
    for (let i = S3.toasts.length - 1; i >= 0; i--) {
      const to = S3.toasts[i], a = Math.min(1, to.t * 5, (to.life - to.t) * 4);
      if (a <= 0) continue;
      g2.globalAlpha = clamp(a, 0, 1);
      const w = Math.min(1300, textW(g2, to.s, 30, 700) + 80), x = W / 2 - w / 2;
      softShadow(g2, x, y, w, 64, 0.35);
      fillRR(g2, x, y, w, 64, 32, to.c || CREAM);
      textFit(g2, to.s, x + w / 2, y + 34, w - 50, 30, INK, "center", 700);
      g2.globalAlpha = 1;
      y -= 76;
    }
  }
  function makeResults(res, title, party) {
    return { rows: res, title: title || "Results", t: 0, conf: new Particles(220), party, fired: false };
  }
  function drawResults(g2, S3, dt) {
    const R = S3.results, t = R.t += dt, rows = R.rows;
    drawBackdrop(g2, S3.t);
    if (!R.fired && t > 0.5) {
      R.fired = true;
      for (let i = 0; i < 5; i++) R.conf.burst(360 + i * 300, 260, 26, { colors: CONFETTI, speed: 520, g: 520, life: 2.2, shape: "s", size: 20 });
    }
    text(g2, R.title, W / 2, 96, 80, CREAM, "center", 700);
    const top = rows.slice(0, 3), baseY = 760, order = top.length === 3 ? [1, 0, 2] : top.length === 2 ? [0, 1] : [0];
    const pw = 300, x0 = W / 2 - 520 - (order.length - 1) * pw / 2 + (order.length === 1 ? 0 : 0);
    order.forEach((idx, slot) => {
      const r = top[idx], hgt = [330, 240, 170][idx], x = (rows.length > 3 ? 560 : W / 2) - (order.length - 1) * (pw + 20) / 2 + slot * (pw + 20);
      const k = ease.back(clamp((t - 0.2 - idx * 0.15) * 1.6, 0, 1)), top0 = baseY - hgt * k;
      fillRR(g2, x - pw / 2, top0, pw, hgt * k + 40, 26, shade(COLORS[r.p.color], -0.25));
      fillRR(g2, x - pw / 2, top0, pw, 26, 13, COLORS[r.p.color]);
      text(g2, ORD[idx], x, top0 + Math.min(hgt * k, 90) * 0.55 + 14, 60, rgba(CREAM, 0.92), "center", 700);
      const hop = idx === 0 ? Math.abs(Math.sin(t * 5)) * 26 : 0;
      drawBean(g2, x, top0 - hop, 200, COLORS[r.p.color], r.p.face, { mood: idx === 0 ? "happy" : void 0, crown: false, arms: idx === 0 ? [-2.2, -0.9] : void 0 });
      textFit(g2, r.p.name, x, baseY + 84, pw - 10, 36, CREAM, "center", 700);
      if (r.label != null) textFit(g2, String(r.label), x, baseY + 128, pw - 10, 30, SUN, "center", 700);
    });
    if (rows.length > 3) {
      panel(g2, 1130, 220, 700, 90 + (rows.length - 3) * 84, 30, PLUM);
      rows.slice(3).forEach((r, i) => {
        const y = 290 + i * 84;
        text(g2, ORD[i + 3], 1170, y, 34, rgba(CREAM, 0.7), "left", 700);
        beanBadge(g2, 1300, y, 30, r.p);
        textFit(g2, r.p.name, 1348, y + 2, 280, 34, CREAM, "left", 700);
        if (r.label != null) text(g2, String(r.label), 1800, y + 2, 30, SUN, "right", 700);
      });
    }
    if (R.party && !R.party.final) {
      const sc2 = R.party.totals, y0 = 954, n = sc2.length, sp = Math.min(170, 1100 / n), tw = 420 + n * sp, x02 = W / 2 - tw / 2;
      fillRR(g2, x02 - 30, y0 - 34, tw + 60, 68, 34, "rgba(12,10,34,0.6)");
      text(g2, "Party scores after round " + R.party.round, x02, y0 + 1, 28, rgba(CREAM, 0.8), "left", 500);
      sc2.forEach((s, i) => {
        beanBadge(g2, x02 + 440 + i * sp, y0, 24, s.p);
        text(g2, String(s.pts), x02 + 474 + i * sp, y0 + 2, 32, CREAM, "left", 700);
      });
    }
    R.conf.update(dt);
    R.conf.draw(g2);
    if (t > 1.2) pill(g2, S3.party && R.party && !R.party.final ? "Next round in " + Math.max(1, Math.ceil(S3.autoT)) : "Press OK to go back to the games", W / 2, 1030, 30, SUN, INK, 40);
  }

  // src/screen/main.js
  var S2 = {
    view: "home",
    t: 0,
    dt: 0,
    focus: 0,
    railX: 0,
    cards: [PARTY, CUSTOM].concat(GAMES),
    def: null,
    game: null,
    playing: [],
    watchers: [],
    count: 0,
    lastCount: 9,
    paused: false,
    pauseFocus: 0,
    waitFor: null,
    waitT: 0,
    results: null,
    party: null,
    autoT: 0,
    toasts: [],
    updateReady: false,
    lastInput: 0,
    mouse: null,
    opt: {},
    optFocus: 0
  };
  var PLACE_PTS = [10, 7, 5, 4, 3, 2, 1, 1];
  var inGame = () => S2.view === "play" || S2.view === "count";
  var holding = () => !!(S2.view === "count" && S2.game && S2.game.hold && S2.game.hold());
  var live = () => inGame() && !S2.paused && !S2.waitFor;
  function toast(s, c) {
    S2.toasts.push({ s: String(s), t: 0, life: 3, c });
    if (S2.toasts.length > 3) S2.toasts.shift();
  }
  var canControl = (p) => !p || p.local || P.free || p.id === P.hostId || !host() || !host().connected;
  function layoutFor(p) {
    const ctrl = canControl(p), h = host(), who = h && h.connected ? h.name : "The host";
    if (S2.view === "home") return { l: "nav", o: { title: ctrl ? "Pick a game" : who + " is picking", ctrl, ok: "Play" } };
    if (S2.view === "intro") {
      if (ctrl) return { l: "nav", o: { title: S2.def.name, ctrl: true, ok: "Start" } };
      return { l: "wait", o: { title: S2.def.name, sub: S2.playing.indexOf(p) >= 0 ? "Get ready. " + who + " starts the game." : "You are watching this one." } };
    }
    if (S2.view === "results") return { l: "nav", o: { title: "Results", ctrl, ok: "Continue" } };
    if (inGame()) {
      if (S2.paused || S2.waitFor) return ctrl ? { l: "nav", o: { title: S2.waitFor ? "Waiting for a player" : "Paused", ctrl: true, ok: "Choose" } } : { l: "wait", o: { title: "Paused", sub: who + " can resume the game." } };
      if (S2.playing.indexOf(p) < 0) return { l: "wait", o: { title: S2.def.name, sub: "You are in. You will play in the next game." } };
      let lay = null;
      try {
        lay = S2.game.layout ? S2.game.layout(p) : null;
      } catch (e) {
        lay = null;
      }
      return lay || { l: "wait", o: { title: S2.def.name, sub: "Watch the TV" } };
    }
    return { l: "wait", o: { title: "Homebase", sub: "" } };
  }
  function syncLayout(p) {
    if (!p || p.local || !p.connected) return;
    const lay = layoutFor(p), key = JSON.stringify(lay);
    if (p._lay === key) return;
    p._lay = key;
    send(p, { t: "lay", l: lay.l, o: lay.o });
  }
  function syncAll(force) {
    P.list.forEach((p) => {
      if (force) p._lay = null;
      syncLayout(p);
    });
  }
  function syncRoster() {
    const m = { t: "ros", host: P.hostId, lock: P.lock, free: P.free, list: P.list.map((p) => ({ id: p.id, seat: p.seat, n: p.name, c: p.color, on: !!p.connected, local: !!p.local })) };
    P.list.forEach((p) => send(p, m));
  }
  P.on.join = (p, info) => {
    p._lay = null;
    sfx.join();
    toast(info.back ? p.name + " is back" : p.name + " joined");
    if (S2.view === "home" || S2.view === "intro") removeLocal();
    if (inGame() && S2.playing.indexOf(p) < 0 && S2.watchers.indexOf(p) < 0) S2.watchers.push(p);
    if (inGame() && S2.playing.indexOf(p) >= 0) {
      try {
        S2.game.onReturn && S2.game.onReturn(p);
      } catch (e) {
      }
      if (S2.waitFor === p) {
        S2.waitFor = null;
        duckMusic(false);
        if (S2.view === "play") {
          S2.view = "count";
          S2.count = 2.4;
          S2.lastCount = 9;
          S2.resuming = true;
        }
      }
    }
    if (S2.view === "intro") pickPlayers(S2.def);
    syncAll();
    syncRoster();
  };
  P.on.leave = (p) => {
    sfx.leave();
    toast(p.name + " lost connection");
    if (inGame() && S2.playing.indexOf(p) >= 0) {
      try {
        S2.game.onDrop && S2.game.onDrop(p);
      } catch (e) {
      }
      if (S2.def.onDrop !== "continue" && !S2.waitFor && !S2.paused && phones().length + (byId("local") ? 1 : 0) > 0) {
        S2.waitFor = p;
        S2.waitT = 20;
        duckMusic(true);
      }
    }
    if (S2.view === "intro") pickPlayers(S2.def);
    syncAll();
    syncRoster();
  };
  P.on.change = (kind) => {
    if (kind === "host") {
      const h = host();
      if (h) toast(h.name + " is in control now", "#FFD23F");
    }
    syncAll();
    syncRoster();
  };
  P.on.msg = (p, m) => {
    switch (m.t) {
      case "prof":
        setProfile(p, m);
        syncRoster();
        break;
      case "bye":
        toast(p.name + " left");
        removePlayer(p, "bye");
        if (S2.view === "intro") pickPlayers(S2.def);
        break;
      case "req":
        if (canControl(p)) break;
        if (!host() || !host().connected) {
          setHost(p.id, "req");
          break;
        }
        toast(p.name + " is asking for control");
        send(host(), { t: "ask", id: p.id, name: p.name });
        break;
      case "give":
        if (p.id === P.hostId && byId(m.to)) setHost(m.to, "given");
        break;
      case "kick":
        if (p.id === P.hostId) {
          const k = byId(m.id);
          if (k && k !== p) {
            toast(k.name + " was removed");
            kick(m.id);
          }
        }
        break;
      case "set":
        if (p.id === P.hostId) {
          if (m.lock != null) P.lock = !!m.lock;
          if (m.free != null) P.free = !!m.free;
          syncAll();
          syncRoster();
        }
        break;
      case "away":
        p.away = true;
        break;
      case "back":
        p.away = false;
        break;
      case "b":
      case "a":
      case "s":
      case "k":
      case "p":
      case "q":
      case "w":
        onInput(p, m);
        break;
      default:
        break;
    }
  };
  var lastDeny = 0;
  function deny(p) {
    sfx.deny();
    send(p, { t: "msg", s: "Only the host can choose right now" });
    if (S2.t - lastDeny > 4) {
      lastDeny = S2.t;
      const h = host();
      toast((h ? h.name : "The host") + " is choosing. Others can tap Ask for control.");
    }
  }
  function onInput(p, m) {
    S2.lastInput = S2.t;
    const i = p.in;
    if (m.t === "b") i.b[m.b] = !!m.d;
    else if (m.t === "a") {
      i.x = clamp(+m.x || 0, -1, 1);
      i.y = clamp(+m.y || 0, -1, 1);
    } else if (m.t === "p") {
      i.px = clamp(i.px + (+m.dx || 0), 0, 1);
      i.py = clamp(i.py + (+m.dy || 0), 0, 1);
    }
    if (m.t === "b" && m.b === "menu") {
      if (m.d) menuPressed();
      return;
    }
    if (live()) {
      if ((S2.view === "play" || holding()) && S2.playing.indexOf(p) >= 0 && S2.game.input) {
        try {
          S2.game.input(p, m);
        } catch (e) {
          gameCrash(e);
        }
      }
      return;
    }
    if (m.t === "b" && m.d) {
      const n = { l: "left", r: "right", u: "up", d: "down", a: "ok", b: "back" }[m.b];
      if (!n) return;
      if (canControl(p)) nav(n);
      else deny(p);
    }
  }
  function menuPressed() {
    if (!inGame() || S2.waitFor) return;
    if (S2.paused) resume();
    else {
      S2.paused = true;
      S2.pauseFocus = 0;
      sfx.back();
      duckMusic(true);
      syncAll();
    }
  }
  function nav(n) {
    const cards = S2.cards.length;
    if (S2.view === "home") {
      const C = 4, f = S2.focus;
      if (n === "left") {
        S2.focus = f % C === 0 ? Math.min(cards - 1, f + C - 1) : f - 1;
        sfx.move();
      } else if (n === "right") {
        S2.focus = f % C === C - 1 || f === cards - 1 ? f - f % C : f + 1;
        sfx.move();
      } else if (n === "up") {
        S2.focus = f - C >= 0 ? f - C : f + C * Math.floor((cards - 1 - f) / C);
        sfx.move();
      } else if (n === "down") {
        S2.focus = f + C < cards ? f + C : f % C;
        sfx.move();
      } else if (n === "ok") {
        sfx.ok();
        openIntro(S2.cards[S2.focus]);
      }
    } else if (S2.view === "intro") {
      const ops = S2.def.options || [];
      if (n === "ok") {
        sfx.ok();
        startGame();
      } else if (n === "back") {
        sfx.back();
        S2.party = null;
        goHome();
      } else if (ops.length && (n === "up" || n === "down")) {
        S2.optFocus = (S2.optFocus + (n === "up" ? ops.length - 1 : 1)) % ops.length;
        sfx.move();
      } else if (ops.length && (n === "left" || n === "right")) {
        const o = ops[S2.optFocus], cur = S2.opt[S2.def.id];
        cur[o.id] = (cur[o.id] + (n === "left" ? o.choices.length - 1 : 1)) % o.choices.length;
        sfx.move();
      }
    } else if (S2.view === "results") {
      if ((n === "ok" || n === "back") && S2.results.t > 0.8) {
        sfx.ok();
        afterResults();
      }
    } else if (inGame()) {
      if (S2.waitFor) {
        if (n === "ok") continueWithout();
        return;
      }
      if (!S2.paused) return;
      if (n === "up") {
        S2.pauseFocus = (S2.pauseFocus + 2) % 3;
        sfx.move();
      } else if (n === "down") {
        S2.pauseFocus = (S2.pauseFocus + 1) % 3;
        sfx.move();
      } else if (n === "back") resume();
      else if (n === "ok") {
        sfx.ok();
        if (S2.pauseFocus === 0) resume();
        else if (S2.pauseFocus === 1) restart();
        else {
          S2.party = null;
          goHome();
        }
      }
    }
  }
  function pickPlayers(def2) {
    let list = phones();
    if (!list.length) list = [addLocal()];
    else removeLocal();
    list = list.slice().sort((a, b) => a.seat - b.seat);
    S2.playing = list.slice(0, def2.max);
    S2.watchers = list.slice(def2.max);
  }
  function openIntro(def2) {
    if (def2.id === "party") {
      startParty();
      return;
    }
    if (def2.link) {
      location.href = def2.link + location.search;
      return;
    }
    S2.def = def2;
    pickPlayers(def2);
    S2.view = "intro";
    S2.autoT = S2.party ? 6 : 0;
    S2.optFocus = 0;
    if (!S2.opt[def2.id]) {
      S2.opt[def2.id] = {};
      (def2.options || []).forEach((o) => {
        S2.opt[def2.id][o.id] = o.def || 0;
      });
    }
    syncAll();
  }
  function makeApi() {
    return {
      players: S2.playing,
      W,
      H,
      sfx,
      toast,
      party: !!S2.party,
      opt: Object.assign({}, S2.opt[S2.def.id]),
      rumble(p, ms) {
        if (p && !p.local) send(p, { t: "rum", ms: ms || 40 });
      },
      tell(p, s) {
        if (p && !p.local) send(p, { t: "msg", s });
      },
      layout(p) {
        if (p) {
          p._lay = null;
          syncLayout(p);
        } else S2.playing.forEach((q2) => {
          q2._lay = null;
          syncLayout(q2);
        });
      },
      end(rows, title) {
        endGame(rows, title);
      }
    };
  }
  function startGame() {
    pickPlayers(S2.def);
    S2.playing.forEach((p) => {
      p.in.x = 0;
      p.in.y = 0;
      p.in.b = {};
      p.in.px = 0.5;
      p.in.py = 0.5;
    });
    try {
      S2.game = S2.def.create(makeApi());
    } catch (e) {
      gameCrash(e);
      return;
    }
    S2.view = "count";
    S2.count = 3.4;
    S2.lastCount = 9;
    S2.paused = false;
    S2.waitFor = null;
    S2.resuming = false;
    S2.fpsN = 0;
    S2.fpsT = 0;
    S2.fpsLogged = false;
    duckMusic(false);
    playMusic(S2.def.music || (S2.def.kind === "race" ? "race" : S2.def.kind === "sport" ? "sport" : "party"));
    log("game", { id: S2.def.id, players: S2.playing.length, local: S2.playing.filter((p) => p.local).length, party: !!S2.party });
    syncAll(true);
  }
  function destroyGame() {
    if (S2.game) {
      try {
        S2.game.destroy && S2.game.destroy();
      } catch (e) {
      }
      S2.game = null;
    }
  }
  function endGame(rows, title) {
    if (S2.view !== "play" && S2.view !== "count") return;
    rows = (rows || []).filter((r) => r && r.p);
    rows.forEach((r, i) => {
      r.p.pts = (r.p.pts || 0) + PLACE_PTS[Math.min(i, 7)];
      if (i === 0) r.p.wins = (r.p.wins || 0) + 1;
    });
    let party = null;
    if (S2.party) {
      rows.forEach((r, i) => {
        S2.party.totals[r.p.id] = (S2.party.totals[r.p.id] || 0) + PLACE_PTS[Math.min(i, 7)];
      });
      party = { round: S2.party.i + 1, final: false, totals: partyTotals() };
    }
    destroyGame();
    savePlayers();
    S2.results = makeResults(rows, title || S2.def.name + " results", party);
    S2.view = "results";
    S2.autoT = 8;
    S2.paused = false;
    S2.waitFor = null;
    duckMusic(false);
    sfx.win();
    log("game_end", { id: S2.def.id, n: rows.length });
    syncAll(true);
  }
  function partyTotals() {
    return Object.keys(S2.party.totals).map((id) => ({ p: byId(id), pts: S2.party.totals[id] })).filter((x) => x.p).sort((a, b) => b.pts - a.pts);
  }
  function startParty() {
    const minis = GAMES.filter((d) => d.kind === "party");
    S2.party = { queue: shuffle(minis.slice()).slice(0, 5), i: 0, totals: {} };
    openIntro(S2.party.queue[0]);
  }
  function afterResults() {
    if (!S2.party) {
      goHome();
      return;
    }
    if (S2.results.party && S2.results.party.final) {
      S2.party = null;
      goHome();
      return;
    }
    S2.party.i++;
    if (S2.party.i < S2.party.queue.length) {
      openIntro(S2.party.queue[S2.party.i]);
      return;
    }
    const tot = partyTotals();
    S2.results = makeResults(tot.map((x) => ({ p: x.p, label: x.pts + " points" })), "Party winners", { final: true, totals: tot });
    S2.autoT = 9999;
    sfx.win();
    syncAll(true);
  }
  function goHome() {
    destroyGame();
    S2.view = "home";
    S2.paused = false;
    S2.waitFor = null;
    duckMusic(false);
    playMusic("menu");
    if (phones().length) removeLocal();
    syncAll(true);
  }
  function resume() {
    S2.paused = false;
    duckMusic(false);
    sfx.ok();
    syncAll(true);
  }
  function restart() {
    destroyGame();
    S2.paused = false;
    startGame();
  }
  function continueWithout() {
    S2.waitFor = null;
    duckMusic(false);
    syncAll(true);
  }
  function gameCrash(e) {
    log("game_crash", { id: S2.def && S2.def.id, msg: String(e && e.message).slice(0, 300), stack: String(e && e.stack || "").slice(0, 700) });
    if (window.console) console.error(e);
    toast("That game hit a problem and was reported. Back to the games.");
    S2.party = null;
    destroyGame();
    goHome();
  }
  var KEY = { 37: "left", 38: "up", 39: "right", 40: "down", 13: "ok", 32: "ok2", 27: "back", 461: "back", 8: "back", 10009: "back", 80: "menu", 19: "menu", 415: "menu" };
  function localKey(k, down) {
    S2.lastInput = S2.t;
    const lp = byId("local");
    if (k === "menu" || k === "back" && inGame() && !S2.paused && !S2.waitFor) {
      if (down) {
        if (inGame()) menuPressed();
        else nav("back");
      }
      return;
    }
    if (live()) {
      if (lp && S2.playing.indexOf(lp) >= 0) {
        const b = { left: "l", right: "r", up: "u", down: "d", ok: "a", ok2: "b" }[k];
        if (b) {
          onInput(lp, { t: "b", b, d: down ? 1 : 0 });
          const x = (lp.in.b.r ? 1 : 0) - (lp.in.b.l ? 1 : 0), y = (lp.in.b.u ? 1 : 0) - (lp.in.b.d ? 1 : 0);
          if (x !== lp.in.x || y !== lp.in.y) onInput(lp, { t: "a", x, y });
        }
      }
      return;
    }
    if (down) nav(k === "ok2" ? "ok" : k);
  }
  function setupLocalInput() {
    window.addEventListener("keydown", (e) => {
      unlockAudio();
      log("first_key", { code: e.keyCode }, "key");
      const k = KEY[e.keyCode];
      if (!k) return;
      if (e.preventDefault) e.preventDefault();
      if (e.repeat) return;
      localKey(k, true);
    });
    window.addEventListener("keyup", (e) => {
      const k = KEY[e.keyCode];
      if (k) localKey(k, false);
    });
    window.addEventListener("mousemove", (e) => {
      log("first_mouse", null, "mouse");
      const q2 = toLogical(e.clientX, e.clientY);
      S2.mouse = q2;
      const lp = byId("local");
      if (lp) {
        lp.in.px = clamp(q2.x / W, 0, 1);
        lp.in.py = clamp(q2.y / H, 0, 1);
      }
      if (S2.view === "home") {
        const i = cardAt(q2);
        if (i >= 0 && i !== S2.focus) {
          S2.focus = i;
          sfx.move();
        }
      }
    });
    window.addEventListener("mousedown", (e) => {
      unlockAudio();
      S2.lastInput = S2.t;
      const q2 = toLogical(e.clientX, e.clientY), lp = byId("local");
      if (live()) {
        if (lp && S2.playing.indexOf(lp) >= 0) onInput(lp, { t: "b", b: "a", d: 1 });
        return;
      }
      if (S2.view === "home") {
        const i = cardAt(q2);
        if (i >= 0) {
          S2.focus = i;
          nav("ok");
        }
        return;
      }
      if (inGame() && S2.paused) {
        const i = Math.floor((q2.y - (H - 560) / 2 - 170) / 118);
        if (i >= 0 && i < 3) {
          S2.pauseFocus = i;
          nav("ok");
        }
        return;
      }
      nav("ok");
    });
    window.addEventListener("mouseup", () => {
      const lp = byId("local");
      if (lp && lp.in.b.a) onInput(lp, { t: "b", b: "a", d: 0 });
    });
  }
  function cardAt(q2) {
    for (let i = 0; i < S2.cards.length; i++) {
      const r = cardRect(i, S2);
      if (q2.x >= r.x && q2.x <= r.x + r.w && q2.y >= r.y && q2.y <= r.y + r.h) return i;
    }
    return -1;
  }
  var last = 0;
  var perfN = 0;
  var perfT = 0;
  var goodWindows = 0;
  var lastDown = -99;
  function perf(dt) {
    perfN++;
    perfT += dt;
    if (perfN >= 90) {
      const avg = perfT / perfN;
      perfN = 0;
      perfT = 0;
      const q2 = getQuality();
      if (avg > 0.027 && q2 > 0.5) {
        setQuality(q2 - 0.17);
        lastDown = S2.t;
        goodWindows = 0;
        log("quality", { q: getQuality(), avg: Math.round(avg * 1e3) }, "q" + Math.round(getQuality() * 100));
      } else if (avg < 0.0135 && q2 < 1 && S2.t - lastDown > 25) {
        if (++goodWindows > 6) {
          setQuality(q2 + 0.17);
          goodWindows = 0;
        }
      } else goodWindows = 0;
    }
    if (S2.view === "play" && !S2.fpsLogged) {
      S2.fpsN++;
      S2.fpsT += dt;
      if (S2.fpsT > 8) {
        S2.fpsLogged = true;
        const b = backing();
        log("fps", { id: S2.def.id, fps: Math.round(S2.fpsN / S2.fpsT), q: getQuality(), bw: b.bw, bh: b.bh, n: S2.playing.length });
      }
    }
  }
  function frame(ts) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, Math.max(0, (ts - last) / 1e3));
    last = ts;
    S2.dt = dt;
    S2.t += dt;
    perf(dt);
    updateTweens(dt);
    S2.toasts.forEach((t) => {
      t.t += dt;
    });
    S2.toasts = S2.toasts.filter((t) => t.t < t.life);
    if (S2.view === "intro" && S2.party) {
      S2.autoT -= dt;
      if (S2.autoT <= 0) startGame();
    } else if (S2.view === "results" && S2.party) {
      S2.autoT -= dt;
      if (S2.autoT <= 0) afterResults();
    }
    if (S2.view === "count" && !S2.paused && !S2.waitFor && !holding()) {
      S2.count -= dt;
      const n = Math.ceil(S2.count);
      if (n !== S2.lastCount && n <= 3) {
        S2.lastCount = n;
        sfx.count(n);
      }
      if (S2.count <= 0) {
        S2.view = "play";
        if (!S2.resuming) {
          try {
            S2.game.start && S2.game.start();
          } catch (e) {
            gameCrash(e);
          }
        }
        S2.resuming = false;
        syncAll();
      }
    }
    if (S2.view === "play" && !S2.paused && !S2.waitFor) {
      try {
        S2.game.update(dt);
      } catch (e) {
        gameCrash(e);
      }
    }
    if (S2.waitFor) {
      S2.waitT -= dt;
      if (S2.waitT <= 0) continueWithout();
    }
    frameBegin();
    try {
      if (S2.view === "home") drawHome(g, S2);
      else if (S2.view === "intro") drawIntro(g, S2);
      else if (S2.view === "results") drawResults(g, S2, dt);
      else if (S2.game) {
        g.save();
        S2.game.draw(g);
        g.restore();
        if (S2.view === "count" && !holding()) drawCountdown(g, S2);
        if (S2.waitFor) drawWaiting(g, S2);
        else if (S2.paused) drawPause(g, S2);
      }
      drawToasts(g, S2);
    } catch (e) {
      frameEnd();
      if (S2.game) {
        gameCrash(e);
        return;
      }
      throw e;
    }
    frameEnd();
  }
  function checkUpdate() {
    try {
      const x = new XMLHttpRequest();
      x.open("GET", "version.json?x=" + Date.now(), true);
      x.onload = () => {
        try {
          const j = JSON.parse(x.responseText);
          if (j.b && j.b !== "mxh8iys8") {
            S2.updateReady = true;
            S2.newBuild = j.b;
          }
        } catch (e) {
        }
      };
      x.send();
    } catch (e) {
    }
    if (S2.updateReady && S2.view === "home" && S2.t - S2.lastInput > 15) location.replace(location.pathname + "?v=" + S2.newBuild);
  }
  function boot() {
    initGfx(document.getElementById("c"));
    initAudio();
    setupLocalInput();
    startNet();
    playMusic("menu");
    const b = backing();
    log("load", { w: window.innerWidth, h: window.innerHeight, dpr: window.devicePixelRatio || 1, bw: b.bw, bh: b.bh, rtc: !!window.RTCPeerConnection, ac: !!(window.AudioContext || window.webkitAudioContext), build: "mxh8iys8" });
    if (document.fonts && document.fonts.load) {
      try {
        document.fonts.load("700 30px Fredoka");
        document.fonts.load("500 30px Fredoka");
      } catch (e) {
      }
    }
    setInterval(() => {
      tickPlayers(inGame());
      P.list.forEach(syncLayout);
    }, 500);
    setInterval(checkUpdate, 6e4);
    requestAnimationFrame(frame);
  }
  window.HB = {
    S: S2,
    P,
    net,
    nav,
    key: localKey,
    addFake(name) {
      let seat = 0;
      for (let s = 1; s <= 8; s++) if (!P.list.some((p2) => p2.seat === s)) {
        seat = s;
        break;
      }
      const p = { id: "fake" + seat, fake: true, seat, name: name || "Bot " + seat, color: seat - 1, face: seat % 8, connected: true, pts: 0, wins: 0, in: { x: 0, y: 0, b: {}, px: 0.5, py: 0.5 }, conn: null, lastSeen: 1e15 };
      P.list.push(p);
      P.list.sort((a, b) => a.seat - b.seat);
      if (!P.hostId) setHost(p.id);
      removeLocal();
      return p.id;
    },
    input(id, m) {
      const p = byId(id);
      if (p) onInput(p, m);
    },
    end() {
      if (S2.view === "play") endGame(S2.playing.map((p) => ({ p, label: "test" })));
    },
    open(id) {
      const i = S2.cards.map((c) => c.id).indexOf(id);
      if (i >= 0) {
        S2.focus = i;
        if (S2.view !== "home") goHome();
        nav("ok");
      }
    }
  };
  boot();
})();
