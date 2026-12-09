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
        return blob.trim().split("\n").map((line) => line.trim());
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
        return SDPUtils2.splitLines(blob).filter((line) => line.indexOf(prefix) === 0);
      };
      SDPUtils2.parseCandidate = function(line) {
        let parts;
        if (line.indexOf("a=candidate:") === 0) {
          parts = line.substring(12).split(" ");
        } else {
          parts = line.substring(10).split(" ");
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
      SDPUtils2.parseIceOptions = function(line) {
        return line.substring(14).split(" ");
      };
      SDPUtils2.parseRtpMap = function(line) {
        let parts = line.substring(9).split(" ");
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
      SDPUtils2.parseExtmap = function(line) {
        const parts = line.substring(9).split(" ");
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
      SDPUtils2.parseFmtp = function(line) {
        const parsed = {};
        const parts = line.substring(line.indexOf(" ") + 1).split(";");
        for (let j = 0; j < parts.length; j++) {
          const [key, ...rest] = parts[j].trim().split("=");
          parsed[key.trim()] = rest.length ? rest.join("=") : void 0;
        }
        return parsed;
      };
      SDPUtils2.writeFmtp = function(codec) {
        let line = "";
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
          line += "a=fmtp:" + pt + " " + params.join(";") + "\r\n";
        }
        return line;
      };
      SDPUtils2.parseRtcpFb = function(line) {
        const parts = line.substring(line.indexOf(" ") + 1).split(" ");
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
      SDPUtils2.parseSsrcMedia = function(line) {
        const sp = line.indexOf(" ");
        const parts = {
          ssrc: parseInt(line.substring(7, sp), 10)
        };
        const colon = line.indexOf(":", sp);
        if (colon > -1) {
          parts.attribute = line.substring(sp + 1, colon);
          parts.value = line.substring(colon + 1);
        } else {
          parts.attribute = line.substring(sp + 1);
        }
        return parts;
      };
      SDPUtils2.parseSsrcGroup = function(line) {
        const parts = line.substring(13).split(" ");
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
      SDPUtils2.parseFingerprint = function(line) {
        const parts = line.substring(14).split(" ");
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
      SDPUtils2.parseCryptoLine = function(line) {
        const parts = line.substring(9).split(" ");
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
        SDPUtils2.matchPrefix(mediaSection, "a=extmap:").forEach((line) => {
          description.headerExtensions.push(SDPUtils2.parseExtmap(line));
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
        const ssrcs = SDPUtils2.matchPrefix(mediaSection, "a=ssrc:").map((line) => SDPUtils2.parseSsrcMedia(line)).filter((parts) => parts.attribute === "cname");
        const primarySsrc = ssrcs.length > 0 && ssrcs[0].ssrc;
        let secondarySsrc;
        const flows = SDPUtils2.matchPrefix(mediaSection, "a=ssrc-group:FID").map((line) => {
          const parts = line.substring(17).split(" ");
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
        const remoteSsrc = SDPUtils2.matchPrefix(mediaSection, "a=ssrc:").map((line) => SDPUtils2.parseSsrcMedia(line)).filter((obj) => obj.attribute === "cname")[0];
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
        const planB = SDPUtils2.matchPrefix(mediaSection, "a=ssrc:").map((line) => SDPUtils2.parseSsrcMedia(line)).filter((msidParts) => msidParts.attribute === "msid");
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
        const line = SDPUtils2.matchPrefix(mediaSection, "o=")[0];
        const parts = line.substring(2).split(" ");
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
      const sign = uint32 >> 31;
      const exp = (uint32 >> 23 & 255) - 127;
      const fraction = uint32 & 8388607 | 8388608;
      return (sign === 0 ? 1 : -1) * fraction * 2 ** (exp - 23);
    }
    unpack_double() {
      const h32 = this.unpack_uint32();
      const l32 = this.unpack_uint32();
      const sign = h32 >> 31;
      const exp = (h32 >> 20 & 2047) - 1023;
      const hfrac = h32 & 1048575 | 1048576;
      const frac = hfrac * 2 ** (exp - 20) + l32 * 2 ** (exp - 52);
      return (sign === 0 ? 1 : -1) * frac;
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
      let sign = 0;
      if (num < 0) {
        sign = 1;
        num = -num;
      }
      const exp = Math.floor(Math.log(num) / Math.LN2);
      const frac0 = num / 2 ** exp - 1;
      const frac1 = Math.floor(frac0 * 2 ** 52);
      const b32 = 2 ** 32;
      const h32 = sign << 31 | exp + 1023 << 20 | frac1 / b32 & 1048575;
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
      log("Unable to polyfill events");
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
  function log() {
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
  var logging = log;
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
          ["min", "max"].forEach((mix) => {
            if (r[mix] !== void 0) {
              cc.mandatory = cc.mandatory || {};
              cc.mandatory[oldname_(mix, key)] = r[mix];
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
        const sdp2 = desc.sdp.split("\n").filter((line) => {
          return line.trim() !== "a=extmap-allow-mixed";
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
    const logging2 = log;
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
        const total = Math.ceil(size / this.chunkedMTU);
        let index = 0;
        let start = 0;
        while (start < size) {
          const end = Math.min(size, start + this.chunkedMTU);
          const b = blob.slice(start, end);
          const chunk = {
            __peerData: this._dataCount,
            n: index,
            data: b,
            total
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
    constructor(secure, host, port, path, key, pingInterval = 5e3) {
      super();
      this.pingInterval = pingInterval;
      this._disconnected = true;
      this._messagesQueue = [];
      const wsProtocol = secure ? "wss://" : "ws://";
      this._baseUrl = wsProtocol + host + ":" + port + path + "peerjs?key=" + key;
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
      const { host, port, path, key } = this._options;
      const url = new URL("".concat(protocol, "://").concat(host, ":").concat(port).concat(path).concat(key, "/").concat(method));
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

  // src/shared/util.js
  var TAU = Math.PI * 2;
  var clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  var pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  var COLORS = ["#45C4F9", "#FF5D73", "#2EE6A6", "#FFD23F", "#B388FF", "#FF9F1C", "#FF8FD8", "#B8F53B"];
  var COLOR_NAMES = ["Sky", "Coral", "Mint", "Sun", "Grape", "Tangerine", "Rose", "Lime"];
  function hexRgb(h) {
    const n = parseInt(h.slice(1), 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  }
  function shade(h, f) {
    const c = hexRgb(h);
    const t = f < 0 ? 0 : 255, k = Math.abs(f);
    return "rgb(" + Math.round(c[0] + (t - c[0]) * k) + "," + Math.round(c[1] + (t - c[1]) * k) + "," + Math.round(c[2] + (t - c[2]) * k) + ")";
  }
  var log2 = (kind, data, key) => {
    try {
      window.hbLog && window.hbLog(kind, data, key);
    } catch (e) {
    }
  };
  var QUAD = ["#FF5D73", "#45C4F9", "#FFD23F", "#2EE6A6"];
  var IS_PC = typeof location !== "undefined" && /[?&]app=pc/.test(location.search);

  // src/shared/link.js
  var RT = "wss://hgbxafqhohafgjmpncsy.supabase.co/realtime/v1/websocket?apikey=sb_publishable_0S2ZnMqGTIbuk3pKKnDCtg_ADTeDwVP&vsn=1.0.0";
  var ICE = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun.cloudflare.com:3478" }] };
  var W = typeof window !== "undefined" ? window : {};
  var RTC = W.RTCPeerConnection || W.webkitRTCPeerConnection;
  var noop = () => {
  };
  var sdpOf = (d) => W.RTCSessionDescription ? new W.RTCSessionDescription(d) : d;
  var iceOf = (c) => W.RTCIceCandidate ? new W.RTCIceCandidate(c) : c;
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
      if (dead || W.HB_NORT) return;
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
            log2("rt_refused", { r: JSON.stringify(m.payload || "").slice(0, 120) }, "rtr");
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
    let last = 0, pend = null, timer = null;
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
        const now = Date.now();
        if (now - last < 70) {
          pend = m;
          if (!timer) timer = setTimeout(() => {
            timer = null;
            if (pend && !L.dead) {
              const x = pend;
              pend = null;
              last = Date.now();
              relay(x);
            }
          }, 70);
          return;
        }
        last = now;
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
      log2("link_fast", null, "lf");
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
  function joinRoom(room, me) {
    const L = makeLink("tv"), nonce = Math.random().toString(36).slice(2, 10);
    let kT = null, tries = 0, alt = null, peer = null, altT = null;
    function msg(d, via) {
      if (d.from !== "tv" || L.dead) return;
      if (d.t === "ok") {
        L.via = via;
        if (!L.open) {
          L.open = true;
          if (via.direct) {
            L.fast = true;
            log2("link_pj", null, "lpj");
          }
          clearInterval(kT);
          kT = null;
          L.emit("open");
        }
      } else if (d.t === "m") {
        if (L.open) L.emit("data", d.d);
      } else if (d.t === "off") answer(d.sdp);
      else if (d.t === "ice") addIce(L, d.c);
      else if (d.t === "bye") {
        if (L.open && (!d.n || d.n === nonce)) {
          L.open = false;
          closeRtc(L);
          L.emit("close");
        }
      }
    }
    const ch = new Channel(room, me, { up(ok) {
      if (ok) knock();
    }, msg(d) {
      msg(d, ch);
    } });
    L.via = ch;
    function knock() {
      if (L.dead || L.open) return;
      const k = () => {
        if (L.dead || L.open) {
          clearInterval(kT);
          kT = null;
          return;
        }
        tries++;
        ch.send("tv", { t: "k", n: nonce });
        if (alt) alt.send("tv", { t: "k", n: nonce });
        if (tries === 5) L.emit("quiet");
      };
      k();
      if (!kT) kT = setInterval(k, 1500);
    }
    function answer(sdp2) {
      if (!RTC) return;
      closeRtc(L);
      let pc;
      try {
        pc = new RTC(ICE);
      } catch (e) {
        return;
      }
      L.pc = pc;
      pc.ondatachannel = (e) => wire(L, e.channel);
      pc.onicecandidate = (e) => {
        if (e.candidate && !L.dead) ch.send("tv", { t: "ice", c: cand(e.candidate) });
      };
      pc.setRemoteDescription(sdpOf(sdp2)).then(() => {
        remoteSet(L);
        return pc.createAnswer();
      }).then((a) => pc.setLocalDescription(a).then(() => {
        ch.send("tv", { t: "ans", sdp: { type: a.type, sdp: a.sdp } });
      })).catch(noop);
    }
    function startAlt() {
      if (L.dead || L.open || peer || W.HB_NOPJ) return;
      let p;
      try {
        p = peer = new $416260bce337df90$export$ecd1fc136c422448({ debug: 0 });
      } catch (e) {
        return;
      }
      const dial = () => {
        if (L.dead || peer !== p || p.destroyed) return;
        let c;
        try {
          c = p.connect("hb2-" + room, { reliable: true, serialization: "json" });
        } catch (e) {
          return;
        }
        const via = { direct: true, send(to, d) {
          if (!c.open) return false;
          d.to = to;
          d.from = me;
          try {
            c.send(d);
            return true;
          } catch (e) {
            return false;
          }
        } };
        c.on("open", () => {
          if (L.dead) return;
          alt = via;
          knock();
        });
        c.on("data", (d) => {
          if (typeof d === "string") {
            try {
              d = JSON.parse(d);
            } catch (e) {
              return;
            }
          }
          if (d && d.to === me) msg(d, via);
        });
        c.on("close", () => {
          if (alt === via) alt = null;
          if (L.via === via && L.open) {
            L.open = false;
            closeRtc(L);
            L.emit("close");
          }
        });
        c.on("error", noop);
      };
      p.on("open", dial);
      p.on("error", (e) => {
        if (L.dead || peer !== p) return;
        if (e.type === "peer-unavailable") setTimeout(dial, 3e3);
        else {
          try {
            p.destroy();
          } catch (_) {
          }
          peer = null;
          altT = setTimeout(startAlt, 5e3);
        }
      });
    }
    altT = setTimeout(startAlt, 4e3);
    sender(L, (m) => L.via.send("tv", { t: "m", d: m }));
    L.close = () => {
      if (L.dead) return;
      L.dead = true;
      L.open = false;
      clearInterval(kT);
      clearTimeout(altT);
      L.via.send("tv", { t: "bye", n: nonce });
      closeRtc(L);
      setTimeout(() => {
        ch.close();
        try {
          if (peer) peer.destroy();
        } catch (e) {
        }
      }, 200);
    };
    setTimeout(() => {
      if (!L.dead && !L.open && !ch.joined() && !alt) L.emit("offline");
    }, 9e3);
    return L;
  }

  // src/pad/sensors.js
  var sens = {
    ok: false,
    events: 0,
    hasRot: false,
    hasLin: false,
    started: false,
    ios: /iPhone|iPad|iPod/.test(navigator.userAgent),
    G: [0, 0, 9.8],
    rot: [0, 0, 0],
    lin: [0, 0, 0],
    steerBase: 0,
    lastSteer: 0,
    tiltBase: [0, 0],
    onSwing: null,
    onPunch: null,
    shake: 0,
    pdx: 0,
    pdy: 0
  };
  var swinging = false;
  var peak = 0;
  var swingT0 = 0;
  var lastSwing = 0;
  var twist = 0;
  var lastPunch = 0;
  var lastT = 0;
  var needsPermission = () => typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function";
  function askPermission() {
    return DeviceMotionEvent.requestPermission().then((r) => {
      if (r === "granted") {
        startSensors();
        return true;
      }
      return false;
    }).catch(() => false);
  }
  function startSensors() {
    if (sens.started || typeof window.DeviceMotionEvent === "undefined") return;
    sens.started = true;
    window.addEventListener("devicemotion", onMotion);
  }
  function onMotion(e) {
    const ag = e.accelerationIncludingGravity;
    if (!ag || ag.x == null) return;
    const s = sens.ios ? -1 : 1, ax = ag.x * s, ay = ag.y * s, az = ag.z * s, G = sens.G, now = performance.now();
    let dt = lastT ? (now - lastT) / 1e3 : 0.016;
    lastT = now;
    if (dt > 0.1) dt = 0.1;
    if (!sens.ok) {
      G[0] = ax;
      G[1] = ay;
      G[2] = az;
    }
    const k = 0.14;
    G[0] += (ax - G[0]) * k;
    G[1] += (ay - G[1]) * k;
    G[2] += (az - G[2]) * k;
    sens.ok = true;
    sens.events++;
    const rr = e.rotationRate;
    if (rr && rr.alpha != null) {
      sens.hasRot = true;
      sens.rot[0] = rr.beta || 0;
      sens.rot[1] = rr.gamma || 0;
      sens.rot[2] = rr.alpha || 0;
    }
    const a = e.acceleration;
    if (a && a.x != null) {
      sens.hasLin = true;
      sens.lin[0] = a.x * s;
      sens.lin[1] = a.y * s;
      sens.lin[2] = a.z * s;
    } else {
      sens.lin[0] = ax - G[0];
      sens.lin[1] = ay - G[1];
      sens.lin[2] = az - G[2];
    }
    const w = Math.hypot(sens.rot[0], sens.rot[1], sens.rot[2]), am = Math.hypot(sens.lin[0], sens.lin[1], sens.lin[2]);
    const m = Math.max(w / 320, am / 14);
    if (!swinging) {
      if (m > 1 && now - lastSwing > 550) {
        swinging = true;
        peak = m;
        swingT0 = now;
        twist = 0;
      }
    } else {
      peak = Math.max(peak, m);
      twist += sens.rot[1] * dt;
      if (m < 0.6 || now - swingT0 > 320) {
        swinging = false;
        lastSwing = now;
        if (sens.onSwing) sens.onSwing(clamp((peak - 1) / 1.5, 0.08, 1), clamp(twist / 80, -1, 1));
      }
    }
    if (am > 17 && now - lastPunch > 260) {
      lastPunch = now;
      if (sens.onPunch) sens.onPunch(clamp((am - 17) / 20, 0.2, 1));
    }
    sens.shake += (clamp((am - 2.5) / 14, 0, 1) - sens.shake) * 0.2;
    if (sens.hasRot) {
      const gl = Math.hypot(G[0], G[1], G[2]) || 1, yaw = (sens.rot[0] * G[0] + sens.rot[1] * G[1] + sens.rot[2] * G[2]) / gl, pitch = sens.rot[0];
      if (Math.abs(yaw) > 2) sens.pdx -= yaw * dt / 36;
      if (Math.abs(pitch) > 2) sens.pdy -= pitch * dt / 24;
    }
  }
  function calibrateSteer() {
    const G = sens.G;
    if (Math.hypot(G[0], G[1]) < 2.5) {
      sens.steerBase = Math.PI / 2;
      return;
    }
    const th = Math.atan2(G[0], G[1]);
    sens.steerBase = Math.round(th / (Math.PI / 2)) * (Math.PI / 2);
  }
  function steer() {
    const G = sens.G;
    if (Math.hypot(G[0], G[1]) < 2.5) return sens.lastSteer;
    let d = Math.atan2(G[0], G[1]) - sens.steerBase;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    let v = clamp(-d / 0.6, -1, 1);
    if (Math.abs(v) < 0.06) v = 0;
    sens.lastSteer = v;
    return v;
  }
  function calibrateTilt() {
    sens.tiltBase[0] = sens.G[0];
    sens.tiltBase[1] = sens.G[1];
  }
  function tilt() {
    const x = clamp(-(sens.G[0] - sens.tiltBase[0]) / 3.6, -1, 1), y = clamp(-(sens.G[1] - sens.tiltBase[1]) / 3.6, -1, 1);
    return [Math.abs(x) < 0.08 ? 0 : x, Math.abs(y) < 0.08 ? 0 : y];
  }
  function takePointer() {
    const r = [sens.pdx, sens.pdy];
    sens.pdx = 0;
    sens.pdy = 0;
    return r;
  }

  // src/pad/layouts.js
  function el(tag, cls, parent, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  }
  function place(e, x, y, w, h) {
    e.style.left = x + "%";
    e.style.top = y + "%";
    e.style.width = w + "%";
    e.style.height = h + "%";
    return e;
  }
  function btn(root, api2, o) {
    const b = place(el("div", "b " + (o.cls || ""), root, o.label || ""), o.x, o.y, o.w, o.h);
    if (o.fs) b.style.fontSize = o.fs;
    if (o.bg) {
      b.style.background = o.bg;
      b.style.color = "#17153B";
    }
    const down = (e) => {
      e.preventDefault();
      try {
        b.setPointerCapture(e.pointerId);
      } catch (_) {
      }
      if (b._on) return;
      b._on = true;
      b.classList.add("on");
      api2.vib(10);
      if (o.id) api2.send({ t: "b", b: o.id, d: 1 });
      if (o.down) o.down(e);
    };
    const up = () => {
      if (!b._on) return;
      b._on = false;
      b.classList.remove("on");
      if (o.id) api2.send({ t: "b", b: o.id, d: 0 });
      if (o.up) o.up();
    };
    b.addEventListener("pointerdown", down);
    b.addEventListener("pointerup", up);
    b.addEventListener("pointercancel", up);
    b.addEventListener("lostpointercapture", up);
    return b;
  }
  function label(root, cls, y, html) {
    const e = el("div", cls, root, html);
    e.style.top = y + "%";
    return e;
  }
  function every(ms, fn) {
    const t = setInterval(fn, ms);
    return () => clearInterval(t);
  }
  var esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  var LAYOUTS = {
    // A line of text and nothing to press.
    note(root, o) {
      label(root, "title", 3, esc(o.title || ""));
      const d = place(el("div", "", root, esc(o.text || "")), 8, 28, 84, 40);
      d.style.cssText += ";position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:700;font-size:7vmin;color:#FFF7E6;line-height:1.25";
      return null;
    },
    // Type a short answer and send it to the TV.
    write(root, o, api2) {
      label(root, "title", 3, esc(o.title || ""));
      const q = place(el("div", "", root, esc(o.prompt || "")), 6, 10, 88, 26);
      q.style.cssText += ";position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:700;font-size:5.4vmin;color:#FFF7E6;line-height:1.2;overflow:hidden";
      const ta = place(el("textarea", "", root), 6, 38, 88, 22);
      ta.maxLength = o.max || 60;
      ta.placeholder = o.ph || "Type your answer";
      ta.setAttribute("enterkeyhint", "send");
      ta.style.cssText += ";position:absolute;box-sizing:border-box;border:4px solid var(--pc);border-radius:22px;background:#17153B;color:#FFF7E6;font:600 22px Fredoka,system-ui,sans-serif;padding:14px;resize:none;outline:none;user-select:text;-webkit-user-select:text;touch-action:manipulation";
      let sent = false, b = null;
      const go = () => {
        const v = ta.value.replace(/\s+/g, " ").trim();
        if (sent) return;
        if (!v) {
          api2.toast("Type something first");
          return;
        }
        sent = true;
        ta.disabled = true;
        ta.blur();
        b.innerHTML = "Sent";
        api2.send({ t: "w", v, k: o.k });
      };
      b = btn(root, api2, { x: 6, y: 63, w: 88, h: 14, label: "Send", cls: "pri", fs: "7vmin", down: go });
      ta.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          go();
        }
      });
      return null;
    },
    // Pick one answer from a list.
    pick(root, o, api2) {
      label(root, "title", 3, esc(o.title || ""));
      const q = place(el("div", "", root, esc(o.prompt || "")), 6, 9, 88, 17);
      q.style.cssText += ";position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:700;font-size:4.6vmin;color:#FFF7E6;line-height:1.2;overflow:hidden";
      const opts = o.opts || [], n = opts.length, step = Math.min(15, 68 / Math.max(1, n));
      let done = false;
      opts.forEach((s, i) => {
        const b = btn(root, api2, { x: 6, y: 28 + i * step, w: 88, h: step - 1.6, label: esc(s), fs: n > 5 ? "4.2vmin" : "5vmin", down() {
          if (done) return;
          done = true;
          b.classList.add("pri");
          api2.send({ t: "q", i, k: o.k });
        } });
      });
      return null;
    },
    // Menu navigation: D-pad, OK, Back, Pause.
    nav(root, o, api2) {
      label(root, "title", 3, esc(o.title || "Homebase"));
      if (o.ctrl === false) {
        label(root, "hint", 16, "Want to choose? Ask the host to hand over control.");
        btn(root, api2, { x: 10, y: 34, w: 80, h: 22, label: "Ask for control", cls: "pri", fs: "7vmin", down() {
          api2.send({ t: "req" });
          api2.toast("Asked the host");
        } });
        btn(root, api2, { x: 10, y: 80, w: 80, h: 13, label: "Pause or resume", id: "menu", fs: "5vmin" });
        return null;
      }
      const f = "9vmin";
      btn(root, api2, { x: 37, y: 16, w: 26, h: 17, label: "&#9650;", id: "u", fs: f });
      btn(root, api2, { x: 8, y: 35, w: 27, h: 19, label: "&#9664;", id: "l", fs: f });
      btn(root, api2, { x: 37, y: 35, w: 26, h: 19, label: esc(o.ok || "OK"), id: "a", cls: "pri", fs: "6vmin" });
      btn(root, api2, { x: 65, y: 35, w: 27, h: 19, label: "&#9654;", id: "r", fs: f });
      btn(root, api2, { x: 37, y: 56, w: 26, h: 17, label: "&#9660;", id: "d", fs: f });
      btn(root, api2, { x: 8, y: 80, w: 40, h: 13, label: "Back", id: "b", fs: "5.5vmin" });
      btn(root, api2, { x: 52, y: 80, w: 40, h: 13, label: "Pause", id: "menu", fs: "5.5vmin" });
      return null;
    },
    // Just a message.
    wait(root, o, api2) {
      label(root, "title", 26, esc(o.title || ""));
      label(root, "hint big", 40, esc(o.sub || ""));
      if (o.btn) btn(root, api2, { x: 15, y: 62, w: 70, h: 18, label: esc(o.btn.label), id: o.btn.id, cls: "pri", fs: "7vmin" });
      return null;
    },
    // One giant button. Optionally also reads shaking.
    tap(root, o, api2) {
      label(root, "title", 3, esc(o.title || ""));
      const b = btn(root, api2, { x: 12, y: 18, w: 76, h: 56, label: esc(o.label || "TAP"), id: "a", cls: "pri round", fs: "13vmin" });
      b.style.borderRadius = "50%";
      label(root, "hint", 80, esc(o.hint || ""));
      if (o.shake) return every(100, () => {
        if (api2.motion() && sens.shake > 0.06) api2.send({ t: "k", v: +sens.shake.toFixed(2) });
      });
      return null;
    },
    // Sprint: alternate left and right, or shake.
    dash(root, o, api2) {
      label(root, "title", 3, esc(o.title || "Run!"));
      btn(root, api2, { x: 5, y: 16, w: 43, h: 60, label: "L", id: "l", cls: "pri", fs: "16vmin" });
      btn(root, api2, { x: 52, y: 16, w: 43, h: 60, label: "R", id: "r", cls: "pri", fs: "16vmin" });
      label(root, "hint", 81, api2.motion() ? "Shake the phone, or tap L and R in turn" : "Tap L and R in turn, as fast as you can");
      return every(100, () => {
        if (api2.motion() && sens.shake > 0.06) api2.send({ t: "k", v: +sens.shake.toFixed(2) });
      });
    },
    // Two hold buttons, optional action on top.
    lr(root, o, api2) {
      label(root, "title", 3, esc(o.title || ""));
      const top = o.mid ? 36 : 16, h = o.mid ? 44 : 62;
      if (o.mid) btn(root, api2, { x: 14, y: 14, w: 72, h: 19, label: esc(o.mid), id: "a", cls: "pri", fs: "7vmin" });
      btn(root, api2, { x: 5, y: top, w: 43, h, label: "&#9664;", id: "l", fs: "16vmin" });
      btn(root, api2, { x: 52, y: top, w: 43, h, label: "&#9654;", id: "r", fs: "16vmin" });
      label(root, "hint", 84, esc(o.hint || ""));
      return null;
    },
    // Joystick plus action buttons. Tilting the phone flat also steers when motion is on.
    stick(root, o, api2) {
      label(root, "title", 3, esc(o.title || ""));
      const base = place(el("div", "joy", root), 14, 13, 72, 0);
      base.style.height = "0";
      base.style.paddingBottom = "72%";
      const knob = el("div", "knob", base);
      let active = false, jx = 0, jy = 0, sx = 0, sy = 0, lastSent = "";
      const setKnob = () => {
        knob.style.transform = "translate(" + jx * 34 + "%," + -jy * 34 + "%)";
      };
      const move = (e) => {
        const r = base.getBoundingClientRect(), R = r.width / 2;
        let dx = (e.clientX - r.left - R) / (R * 0.72), dy = (e.clientY - r.top - R) / (R * 0.72);
        const m = Math.hypot(dx, dy);
        if (m > 1) {
          dx /= m;
          dy /= m;
        }
        jx = dx;
        jy = -dy;
        setKnob();
      };
      base.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        try {
          base.setPointerCapture(e.pointerId);
        } catch (_) {
        }
        active = true;
        api2.vib(8);
        move(e);
      });
      base.addEventListener("pointermove", (e) => {
        if (active) move(e);
      });
      const end = () => {
        active = false;
        jx = 0;
        jy = 0;
        setKnob();
      };
      base.addEventListener("pointerup", end);
      base.addEventListener("pointercancel", end);
      base.addEventListener("lostpointercapture", end);
      const bs = o.btns || [{ id: "a", label: "GO" }], bw = 90 / bs.length;
      bs.forEach((b, i) => btn(root, api2, { x: 5 + i * bw, y: 64, w: bw - 3, h: 20, label: esc(b.label), id: b.id, cls: i === 0 ? "pri" : "", fs: "7vmin" }));
      label(root, "hint", 87, o.tilt && api2.motion() ? "Drag the stick, or hold the phone flat and tilt it" : esc(o.hint || "Drag the stick"));
      if (o.tilt) setTimeout(calibrateTilt, 400);
      return every(33, () => {
        let x = jx, y = jy;
        if (!active && o.tilt && api2.motion()) {
          const t = tilt();
          x = t[0];
          y = t[1];
        }
        sx = +x.toFixed(2);
        sy = +y.toFixed(2);
        const key = sx + "," + sy;
        if (key !== lastSent) {
          lastSent = key;
          api2.send({ t: "a", x: sx, y: sy });
        }
      });
    },
    // Four colored buttons.
    quad(root, o, api2) {
      label(root, "title", 3, esc(o.title || ""));
      [[5, 14], [52, 14], [5, 50], [52, 50]].forEach((p, i) => btn(root, api2, { x: p[0], y: p[1], w: 43, h: 34, label: "", bg: QUAD[i], down() {
        api2.send({ t: "q", i });
      } }));
      label(root, "hint", 88, esc(o.hint || ""));
      return null;
    },
    // Touchpad pointer plus fire. Turning the phone also moves the pointer when motion is on.
    aim(root, o, api2) {
      label(root, "title", 3, esc(o.title || ""));
      const pad = place(el("div", "pad", root, "<span>Drag here to aim</span>"), 5, 12, 90, 48);
      let lx = 0, ly = 0, on2 = false, ax = 0, ay = 0;
      pad.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        try {
          pad.setPointerCapture(e.pointerId);
        } catch (_) {
        }
        on2 = true;
        lx = e.clientX;
        ly = e.clientY;
      });
      pad.addEventListener("pointermove", (e) => {
        if (!on2) return;
        const r = pad.getBoundingClientRect();
        ax += (e.clientX - lx) / r.width * 0.85;
        ay += (e.clientY - ly) / r.width * 1.3;
        lx = e.clientX;
        ly = e.clientY;
      });
      const end = () => {
        on2 = false;
      };
      pad.addEventListener("pointerup", end);
      pad.addEventListener("pointercancel", end);
      btn(root, api2, { x: 8, y: 64, w: 84, h: 26, label: esc(o.fire || "FIRE"), id: "a", cls: "pri", fs: "11vmin" });
      takePointer();
      return every(33, () => {
        if (api2.motion() && sens.hasRot) {
          const p = takePointer();
          ax += p[0];
          ay += p[1];
        }
        if (Math.abs(ax) > 15e-4 || Math.abs(ay) > 15e-4) {
          api2.send({ t: "p", dx: +ax.toFixed(4), dy: +ay.toFixed(4) });
          ax = 0;
          ay = 0;
        }
      });
    },
    // Swipe up (or swing the phone) to throw; optional aim buttons.
    swing(root, o, api2) {
      label(root, "title", 3, esc(o.title || ""));
      const withAim = o.aim !== false;
      const zone = place(el("div", "pad swing", root, '<div class="arrow">&#8679;</div><span>' + esc(o.verb || "Swipe up to throw") + "</span>"), 6, 12, 88, withAim ? 52 : 70);
      let pts = [], on2 = false;
      zone.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        try {
          zone.setPointerCapture(e.pointerId);
        } catch (_) {
        }
        on2 = true;
        pts = [[performance.now(), e.clientX, e.clientY]];
      });
      zone.addEventListener("pointermove", (e) => {
        if (on2) {
          pts.push([performance.now(), e.clientX, e.clientY]);
          if (pts.length > 40) pts.shift();
        }
      });
      const end = (e) => {
        if (!on2) return;
        on2 = false;
        const r = zone.getBoundingClientRect(), now = performance.now();
        if (e && e.clientX != null) pts.push([now, e.clientX, e.clientY]);
        const a = pts[0], z = pts[pts.length - 1];
        let k = pts.length - 1;
        while (k > 0 && now - pts[k][0] < 130) k--;
        const b = pts[k], up = (a[2] - z[2]) / r.height, dt = Math.max(16, z[0] - b[0]);
        if (up < 0.1) {
          if (o.tapOk) {
            api2.send({ t: "b", b: "a", d: 1 });
            api2.send({ t: "b", b: "a", d: 0 });
          }
          return;
        }
        const v = (b[2] - z[2]) / r.height / dt * 1e3, w = clamp((z[1] - a[1]) / r.width * 2.4, -1, 1);
        api2.vib(25);
        api2.send({ t: "s", p: +clamp(v / 4.5, 0.15, 1).toFixed(2), w: +w.toFixed(2) });
        zone.classList.add("flash");
        setTimeout(() => zone.classList.remove("flash"), 180);
      };
      zone.addEventListener("pointerup", end);
      zone.addEventListener("pointercancel", () => {
        on2 = false;
      });
      if (withAim) {
        btn(root, api2, { x: 6, y: 68, w: 42, h: 20, label: "&#9664;", id: "l", fs: "10vmin" });
        btn(root, api2, { x: 52, y: 68, w: 42, h: 20, label: "&#9654;", id: "r", fs: "10vmin" });
      }
      label(root, "hint", 91, api2.motion() && o.motion !== false ? "Or swing the phone like the real thing" : esc(o.hint || ""));
      if (o.motion !== false) sens.onSwing = (p, w) => {
        if (api2.motion()) {
          api2.vib(25);
          api2.send({ t: "s", p: +p.toFixed(2), w: +w.toFixed(2), m: 1 });
        }
      };
      return () => {
        sens.onSwing = null;
      };
    },
    // Kart wheel: hold the phone sideways. Tilt to steer (or use the arrows), DRIFT on the left, ITEM on the right.
    wheel(root, o, api2) {
      const land = window.innerWidth > window.innerHeight, box = el("div", "rot", root);
      const size = () => {
        const w = root.clientWidth, h = root.clientHeight;
        if (window.innerWidth > window.innerHeight) {
          box.style.transform = "none";
          box.style.width = w + "px";
          box.style.height = h + "px";
        } else {
          box.style.width = h + "px";
          box.style.height = w + "px";
          box.style.transform = "translateX(" + w + "px) rotate(90deg)";
        }
      };
      size();
      btn(box, api2, { x: 2, y: 30, w: 23, h: 62, label: "DRIFT", id: "b", fs: "4.6vmax" });
      btn(box, api2, { x: 75, y: 30, w: 23, h: 62, label: "ITEM", id: "a", cls: "pri", fs: "4.6vmax" });
      btn(box, api2, { x: 28, y: 58, w: 21, h: 34, label: "&#9664;", id: "l", fs: "7vmax" });
      btn(box, api2, { x: 51, y: 58, w: 21, h: 34, label: "&#9654;", id: "r", fs: "7vmax" });
      const wheelEl = place(el("div", "wheel", box, "<div></div>"), 40, 6, 20, 0);
      wheelEl.style.height = "0";
      wheelEl.style.paddingBottom = "20%";
      const note = el("div", "hint", box, "");
      note.style.top = "46%";
      btn(box, api2, { x: 2, y: 5, w: 23, h: 18, label: "Re-center", fs: "2.6vmax", down() {
        calibrateSteer();
        api2.toast("Steering centered");
      } });
      btn(box, api2, { x: 75, y: 5, w: 23, h: 18, label: "Pause", id: "menu", fs: "2.8vmax" });
      if (!land) el("div", "hint turn", box, "Turn the phone sideways").style.top = "0";
      setTimeout(calibrateSteer, 500);
      let lastX = 9;
      const stop = every(33, () => {
        const m = api2.motion();
        note.textContent = m ? "Tilt to steer" : "Steer with the arrows";
        if (!m) {
          if (lastX !== 0 && lastX !== 9) {
            lastX = 0;
            api2.send({ t: "a", x: 0, y: 0 });
          }
          return;
        }
        const x = +steer().toFixed(2);
        wheelEl.firstChild.style.transform = "rotate(" + x * 70 + "deg)";
        if (x !== lastX) {
          lastX = x;
          api2.send({ t: "a", x, y: 0 });
        }
      });
      window.addEventListener("resize", size);
      return () => {
        stop();
        window.removeEventListener("resize", size);
      };
    },
    // Boxing: two punches and a block. Jabbing the phone forward also punches.
    fight(root, o, api2) {
      label(root, "title", 3, esc(o.title || ""));
      btn(root, api2, { x: 5, y: 13, w: 43, h: 42, label: "LEFT", id: "l", cls: "pri", fs: "8vmin" });
      btn(root, api2, { x: 52, y: 13, w: 43, h: 42, label: "RIGHT", id: "r", cls: "pri", fs: "8vmin" });
      btn(root, api2, { x: 5, y: 59, w: 90, h: 24, label: "BLOCK (hold)", id: "b", fs: "7vmin" });
      label(root, "hint", 87, api2.motion() ? "Or jab the phone forward to punch" : esc(o.hint || ""));
      let side = 0;
      sens.onPunch = () => {
        if (!api2.motion()) return;
        side = 1 - side;
        const b = side ? "l" : "r";
        api2.vib(20);
        api2.send({ t: "b", b, d: 1 });
        setTimeout(() => api2.send({ t: "b", b, d: 0 }), 90);
      };
      return () => {
        sens.onPunch = null;
      };
    }
  };

  // src/screen/ui/avatars.js
  function drawBean(g, x, y, s, color, face, o) {
    o = o || {};
    const sq = o.squash || 0, w = s * 0.76 * (1 + sq * 0.5), h = s * (1 - sq * 0.5), r = w / 2;
    const top = -h, bot = -s * 0.05, dark = shade(color, -0.45);
    g.save();
    g.translate(x, y);
    if (o.alpha != null) g.globalAlpha = o.alpha;
    if (o.shadow !== false) {
      g.fillStyle = "rgba(0,0,0,0.22)";
      g.beginPath();
      g.ellipse(0, 0, r * 1.05, s * 0.07, 0, 0, TAU);
      g.fill();
    }
    if (o.rot) g.rotate(o.rot);
    if (o.flip) g.scale(-1, 1);
    const fo = o.step != null ? Math.sin(o.step) * s * 0.07 : 0;
    g.fillStyle = dark;
    g.beginPath();
    g.ellipse(-r * 0.5, -s * 0.03 - Math.max(0, fo), s * 0.12, s * 0.065, 0, 0, TAU);
    g.fill();
    g.beginPath();
    g.ellipse(r * 0.5, -s * 0.03 - Math.max(0, -fo), s * 0.12, s * 0.065, 0, 0, TAU);
    g.fill();
    if (o.arms) {
      g.strokeStyle = shade(color, -0.2);
      g.lineWidth = s * 0.11;
      g.lineCap = "round";
      for (let i = 0; i < 2; i++) {
        const a = o.arms[i];
        if (a == null) continue;
        const sx = (i ? 1 : -1) * r * 0.82, sy = top + h * 0.55, len = s * 0.3;
        g.beginPath();
        g.moveTo(sx, sy);
        g.lineTo(sx + Math.cos(a) * len, sy + Math.sin(a) * len);
        g.stroke();
      }
    }
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(-r, bot - r * 0.9);
    g.bezierCurveTo(-r, top + r * 0.2, -r * 0.75, top, 0, top);
    g.bezierCurveTo(r * 0.75, top, r, top + r * 0.2, r, bot - r * 0.9);
    g.bezierCurveTo(r, bot - r * 0.1, r * 0.6, bot, 0, bot);
    g.bezierCurveTo(-r * 0.6, bot, -r, bot - r * 0.1, -r, bot - r * 0.9);
    g.fill();
    g.fillStyle = shade(color, -0.16);
    g.beginPath();
    g.moveTo(-r * 0.99, bot - r * 0.75);
    g.bezierCurveTo(-r * 0.55, bot - r * 0.25, r * 0.55, bot - r * 0.25, r * 0.99, bot - r * 0.75);
    g.bezierCurveTo(r, bot - r * 0.1, r * 0.6, bot, 0, bot);
    g.bezierCurveTo(-r * 0.6, bot, -r, bot - r * 0.1, -r * 0.99, bot - r * 0.75);
    g.fill();
    g.fillStyle = "rgba(255,255,255,0.3)";
    g.beginPath();
    g.ellipse(-r * 0.45, top + h * 0.2, r * 0.17, h * 0.09, -0.5, 0, TAU);
    g.fill();
    if (!o.back) drawFace(g, r, top, h, s, color, face | 0, o);
    if (o.crown) {
      const cs = s * 0.16, cy = top + s * 0.02;
      g.fillStyle = "#FFD23F";
      g.beginPath();
      g.moveTo(-cs, cy);
      g.lineTo(-cs, cy - cs * 0.9);
      g.lineTo(-cs * 0.45, cy - cs * 0.4);
      g.lineTo(0, cy - cs * 1.15);
      g.lineTo(cs * 0.45, cy - cs * 0.4);
      g.lineTo(cs, cy - cs * 0.9);
      g.lineTo(cs, cy);
      g.closePath();
      g.fill();
    }
    g.restore();
  }
  function drawFace(g, r, top, h, s, color, face, o) {
    const mood = o.mood, look = o.look || 0, lookY = o.lookY || 0;
    const ey = top + h * 0.37, ex = r * 0.4, er = s * 0.09, ink = "#1b1838";
    const blink = o.blink || 0;
    const eye = (cx, open, style) => {
      if (style === "arc") {
        g.strokeStyle = ink;
        g.lineWidth = s * 0.035;
        g.lineCap = "round";
        g.beginPath();
        g.arc(cx, ey + er * 0.25, er * 0.8, Math.PI * 1.15, Math.PI * 1.85);
        g.stroke();
        return;
      }
      if (style === "x") {
        g.strokeStyle = ink;
        g.lineWidth = s * 0.035;
        g.lineCap = "round";
        g.beginPath();
        g.moveTo(cx - er * 0.6, ey - er * 0.6);
        g.lineTo(cx + er * 0.6, ey + er * 0.6);
        g.moveTo(cx + er * 0.6, ey - er * 0.6);
        g.lineTo(cx - er * 0.6, ey + er * 0.6);
        g.stroke();
        return;
      }
      const oy = Math.max(0.12, open);
      g.fillStyle = "#fff";
      g.beginPath();
      g.ellipse(cx, ey, er, er * oy, 0, 0, TAU);
      g.fill();
      g.fillStyle = ink;
      g.beginPath();
      g.ellipse(cx + look * er * 0.4, ey + lookY * er * 0.35, er * 0.5, er * 0.5 * Math.min(1, oy * 1.2), 0, 0, TAU);
      g.fill();
      g.fillStyle = "#fff";
      g.beginPath();
      g.arc(cx + look * er * 0.4 - er * 0.15, ey + lookY * er * 0.35 - er * 0.18, er * 0.14, 0, TAU);
      g.fill();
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
      g.strokeStyle = ink;
      g.lineWidth = s * 0.04;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(-ex - er, ey - er * 1.35);
      g.lineTo(-ex + er * 0.7, ey - er * 0.95);
      g.moveTo(ex + er, ey - er * 1.35);
      g.lineTo(ex - er * 0.7, ey - er * 0.95);
      g.stroke();
    }
    const my = top + h * 0.57, mw = r * 0.34;
    g.strokeStyle = ink;
    g.fillStyle = ink;
    g.lineWidth = s * 0.035;
    g.lineCap = "round";
    switch (mouth) {
      case 1:
        g.beginPath();
        g.arc(0, my - mw * 0.2, mw, 0.1, Math.PI - 0.1);
        g.closePath();
        g.fill();
        g.fillStyle = "#fff";
        g.fillRect(-mw * 0.7, my - mw * 0.2, mw * 1.4, mw * 0.28);
        break;
      case 2:
        g.beginPath();
        g.ellipse(0, my + mw * 0.2, mw * 0.45, mw * 0.6, 0, 0, TAU);
        g.fill();
        break;
      case 3:
        g.beginPath();
        g.moveTo(-mw * 0.6, my + mw * 0.2);
        g.quadraticCurveTo(0, my + mw * 0.5, mw * 0.8, my - mw * 0.1);
        g.stroke();
        break;
      case 5:
        g.beginPath();
        g.moveTo(-mw * 0.7, my + mw * 0.25);
        g.lineTo(mw * 0.7, my + mw * 0.25);
        g.stroke();
        break;
      case 6:
        g.beginPath();
        g.arc(0, my - mw * 0.4, mw * 1.1, 0.25, Math.PI - 0.25);
        g.stroke();
        break;
      case 7:
        g.beginPath();
        g.arc(0, my - mw * 0.3, mw, 0.2, Math.PI - 0.2);
        g.stroke();
        g.fillStyle = "#ff7a9c";
        g.beginPath();
        g.ellipse(mw * 0.25, my + mw * 0.72, mw * 0.3, mw * 0.36, 0, 0, TAU);
        g.fill();
        break;
      case 8:
        g.beginPath();
        g.arc(0, my + mw * 1.1, mw * 0.9, Math.PI * 1.2, Math.PI * 1.8);
        g.stroke();
        break;
      default:
        g.beginPath();
        g.arc(0, my - mw * 0.3, mw, 0.3, Math.PI - 0.3);
        g.stroke();
    }
  }

  // src/pad/main.js
  var $ = (s, e) => (e || document).querySelector(s);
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
  var NAMES = ["Mango", "Pixel", "Ziggy", "Pepper", "Comet", "Waffle", "Bongo", "Sprout", "Turbo", "Noodle", "Pickle", "Rocket"];
  var A = {
    room: "",
    id: "",
    prof: null,
    peer: null,
    conn: null,
    status: "idle",
    seat: 0,
    color: 0,
    hostId: null,
    roster: null,
    lay: null,
    layClean: null,
    rtt: null,
    lastEcho: 0,
    backoff: 500,
    retryT: null,
    motion: true,
    stop: "",
    app: /HomebaseRemote/.test(navigator.userAgent),
    t0: Date.now(),
    woke: false
  };
  function el2(tag, cls, parent, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  }
  var esc2 = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  function rid() {
    let s = "";
    try {
      const a = new Uint8Array(12);
      crypto.getRandomValues(a);
      for (let i = 0; i < a.length; i++) s += (a[i] % 36).toString(36);
    } catch (e) {
      s = Math.random().toString(36).slice(2) + Date.now().toString(36);
    }
    return "d" + s;
  }
  var vib = (ms) => {
    try {
      navigator.vibrate && navigator.vibrate(ms);
    } catch (e) {
    }
  };
  var toastT = null;
  function toast(s) {
    const t = $("#toast");
    t.textContent = s;
    t.style.display = "block";
    clearTimeout(toastT);
    toastT = setTimeout(() => {
      t.style.display = "none";
    }, 2200);
  }
  var send = (m) => {
    const c = A.conn;
    if (c && c.open) {
      try {
        c.send(m);
        return true;
      } catch (e) {
      }
    }
    return false;
  };
  var motionOn = () => A.motion && sens.ok;
  var api = { send, vib, toast, motion: motionOn };
  var stage;
  var bar;
  function buildShell() {
    const app = $("#app");
    app.innerHTML = "";
    bar = el2("div", "", app);
    bar.id = "bar";
    bar.innerHTML = '<div class="dot"></div><div class="nm"></div><div class="st"></div><div class="mn">&#9776;</div>';
    $(".mn", bar).addEventListener("pointerdown", (e) => {
      e.preventDefault();
      openMenu();
    });
    stage = el2("div", "", app);
    stage.id = "stage";
    document.addEventListener("pointerdown", firstTouch, true);
    window.addEventListener("resize", () => {
      if (A.lay && !$(".screen")) setLayout(A.lay.l, A.lay.o);
    });
  }
  function firstTouch() {
    if (A.woke) return;
    A.woke = true;
    try {
      if (navigator.wakeLock) navigator.wakeLock.request("screen").catch(() => {
      });
    } catch (e) {
    }
    if (!A.app) {
      try {
        const d = document.documentElement;
        if (d.requestFullscreen) d.requestFullscreen().catch(() => {
        });
      } catch (e) {
      }
    }
    if (!needsPermission()) startSensors();
  }
  function paintBar() {
    const c = COLORS[A.color] || COLORS[0];
    document.body.style.setProperty("--pc", c);
    $(".dot", bar).style.background = c;
    $(".nm", bar).textContent = (A.prof ? A.prof.n : "Homebase") + (A.hostId === A.id ? "  (host)" : "");
    $(".st", bar).textContent = A.status === "ready" ? "TV " + A.room + (A.rtt != null ? "  " + A.rtt + " ms" : "") : A.status === "idle" ? "" : "connecting";
  }
  function setLayout(l, o) {
    if (A.layClean) {
      try {
        A.layClean();
      } catch (e) {
      }
      A.layClean = null;
    }
    stage.innerHTML = "";
    A.lay = { l, o };
    const fn = LAYOUTS[l] || LAYOUTS.wait;
    try {
      A.layClean = fn(stage, o || {}, api) || null;
    } catch (e) {
      log2("error", { msg: "layout " + l + ": " + (e && e.message) });
    }
  }
  function statusScreen(title, sub, btnLabel, onBtn) {
    if (A.layClean) {
      try {
        A.layClean();
      } catch (e) {
      }
      A.layClean = null;
    }
    stage.innerHTML = "";
    const s = el2("div", "screen", stage);
    el2("div", "spin", s);
    el2("h2", "", s, esc2(title));
    el2("p", "", s, esc2(sub || ""));
    if (btnLabel) {
      const b = el2("button", "btn2", s, esc2(btnLabel));
      b.addEventListener("click", onBtn);
    }
    if (A.stop) $(".spin", s).style.display = "none";
  }
  function showProfile(first) {
    const p = A.prof ? Object.assign({}, A.prof) : { n: "", c: Math.floor(Math.random() * 8), f: Math.floor(Math.random() * 8) };
    const s = el2("div", "screen top", document.body);
    s.id = "prof";
    el2("h2", "", s, first ? "Make your player" : "Your player");
    const cv = el2("canvas", "", s);
    cv.width = 300;
    cv.height = 300;
    cv.style.width = "150px";
    cv.style.height = "150px";
    const inp = el2("input", "txt", s);
    inp.maxLength = 12;
    inp.placeholder = "Your name";
    inp.value = p.n;
    inp.setAttribute("autocomplete", "off");
    const row = el2("div", "dots", s);
    const draw = () => {
      const k = cv.getContext("2d");
      k.clearRect(0, 0, 300, 300);
      drawBean(k, 150, 280, 250, COLORS[p.c], p.f, {});
      Array.prototype.forEach.call(row.children, (d, i) => d.classList.toggle("sel", i === p.c));
    };
    COLORS.forEach((c, i) => {
      const d = el2("div", "cdot", row);
      d.style.background = c;
      d.title = COLOR_NAMES[i];
      d.addEventListener("click", () => {
        p.c = i;
        draw();
      });
    });
    const fb = el2("button", "btn2 ghost", s, "Change face");
    fb.addEventListener("click", () => {
      p.f = (p.f + 1) % 8;
      draw();
    });
    const ok = el2("button", "btn2", s, first ? "Join" : "Save");
    ok.addEventListener("click", () => {
      p.n = inp.value.replace(/[<>]/g, "").trim().slice(0, 12) || pick(NAMES);
      A.prof = p;
      A.color = p.c;
      ls.set("hb_prof", JSON.stringify(p));
      s.remove();
      paintBar();
      if (A.status === "ready") send({ t: "prof", n: p.n, c: p.c, f: p.f });
      else if (A.room.length !== 4) showCode();
      else connect();
    });
    draw();
  }
  function showCode(msg) {
    if ($("#code")) return;
    const s = el2("div", "screen top", document.body);
    s.id = "code";
    el2("img", "logo", s).src = "icon.png";
    el2("h2", "", s, "Join a TV");
    el2("p", "", s, esc2(msg || "Type the 4-letter code shown on the TV screen."));
    const inp = el2("input", "txt code", s);
    inp.maxLength = 4;
    inp.placeholder = "ABCD";
    inp.setAttribute("autocapitalize", "characters");
    inp.setAttribute("autocomplete", "off");
    inp.value = A.room || "";
    const ok = el2("button", "btn2", s, "Join");
    const go = () => {
      const v = inp.value.toUpperCase().replace(/[^A-Z]/g, "");
      if (v.length !== 4) {
        inp.classList.add("bad");
        return;
      }
      A.room = v;
      A.stop = "";
      try {
        history.replaceState(null, "", "?room=" + v);
      } catch (e) {
      }
      s.remove();
      connect(true);
    };
    ok.addEventListener("click", go);
    inp.addEventListener("keydown", (e) => {
      if (e.keyCode === 13) go();
    });
  }
  function hello() {
    return { t: "hi", id: A.id, n: A.prof.n, c: A.prof.c, f: A.prof.f, v: "3.2.0", cap: { m: sens.ok, app: A.app } };
  }
  function setStatus(s) {
    A.status = s;
    paintBar();
  }
  function connect() {
    clearTimeout(A.retryT);
    if (A.stop || !A.prof || A.room.length !== 4) return;
    window.HB_ROOM = A.room;
    const other = () => {
      A.stop = "user";
      showCode();
    };
    if (A.status !== "ready") {
      setStatus("connecting");
      statusScreen("Looking for TV " + A.room, "Make sure Homebase is open on the TV or PC.", "Use a different code", other);
      A.stop = "";
    }
    if (A.conn) {
      try {
        A.conn.close();
      } catch (e) {
      }
      A.conn = null;
    }
    const c = joinRoom(A.room, A.id);
    A.conn = c;
    c.on("open", () => {
      if (A.conn !== c) return;
      c.send(hello());
      A.lastEcho = Date.now();
      log2("link_open", null, "lo");
    });
    c.on("data", (m) => {
      if (A.conn === c) onMsg(m);
    });
    c.on("close", () => {
      if (A.conn === c) {
        A.conn = null;
        lost();
      }
    });
    c.on("quiet", () => {
      if (A.conn === c && A.status !== "ready") {
        log2("no_tv", null, "ntv");
        statusScreen("No TV with code " + A.room + " yet", "Open Homebase on the TV or PC, or check the code.", "Use a different code", other);
      }
    });
    c.on("offline", () => {
      if (A.conn === c && A.status !== "ready") {
        log2("rt_offline", null, "rto");
        statusScreen("This phone cannot reach Homebase", "Check that it is online. It keeps trying by itself.", "Use a different code", other);
      }
    });
  }
  function lost() {
    if (A.stop) return;
    if (A.status === "ready") {
      setStatus("connecting");
      statusScreen("Reconnecting to TV " + A.room, "Your seat and score are being held.");
    }
    retry(400);
  }
  function retry(ms) {
    clearTimeout(A.retryT);
    if (A.stop) return;
    A.backoff = Math.min(A.backoff * 1.5, 4e3);
    A.retryT = setTimeout(connect, ms || A.backoff);
  }
  function onMsg(m) {
    if (!m || typeof m !== "object") return;
    A.lastEcho = Date.now();
    switch (m.t) {
      case "wel":
        A.seat = m.seat;
        A.color = m.color;
        A.backoff = 500;
        if (m.host) A.hostId = A.id;
        else if (A.hostId === A.id) A.hostId = null;
        if (A.status !== "ready") {
          log2("conn_open", { ms: Date.now() - A.t0, seat: m.seat }, "co");
          if (!A.lay) statusScreen("Connected", "Getting your controls.");
          else setLayout(A.lay.l, A.lay.o);
        }
        ls.set("hb_last_room", A.room);
        setStatus("ready");
        break;
      case "lay":
        setLayout(m.l, m.o);
        break;
      case "ros":
        A.roster = m;
        A.hostId = m.host;
        paintBar();
        if ($("#menu")) openMenu();
        break;
      case "rum":
        vib(m.ms || 40);
        break;
      case "msg":
        toast(m.s);
        break;
      case "hb":
        A.rtt = Math.max(0, Date.now() - m.ts);
        break;
      case "ask":
        askPrompt(m);
        break;
      case "no":
        A.stop = m.why;
        setStatus("idle");
        if (m.why === "full") statusScreen("That TV is full", "Eight players are already in.", "Try again", () => {
          A.stop = "";
          connect(true);
        });
        else if (m.why === "lock") statusScreen("The room is locked", "Ask the host to unlock it from their phone menu.", "Try again", () => {
          A.stop = "";
          connect(true);
        });
        else if (m.why === "kick") statusScreen("You were removed", "The host removed this phone from the TV.", "Join another TV", () => {
          showCode();
        });
        else if (m.why === "moved") statusScreen("Playing in another window", "This phone joined again somewhere else.", "Play here instead", () => {
          A.stop = "";
          connect(true);
        });
        break;
      default:
        break;
    }
  }
  function askPrompt(m) {
    const old = $("#ask");
    if (old) old.remove();
    const s = el2("div", "sheet", document.body);
    s.id = "ask";
    el2("h3", "", s, esc2(m.name) + " wants control");
    el2("p", "", s, "They would choose the games and start them.");
    const y = el2("button", "btn2", s, "Give control");
    y.addEventListener("click", () => {
      send({ t: "give", to: m.id });
      s.remove();
    });
    const n = el2("button", "btn2 ghost", s, "Keep it");
    n.addEventListener("click", () => s.remove());
    vib(60);
    setTimeout(() => {
      if (s.parentNode) s.remove();
    }, 15e3);
  }
  function openMenu() {
    const old = $("#menu");
    if (old) old.remove();
    const s = el2("div", "sheet", document.body);
    s.id = "menu";
    const item = (label2, fn, cls) => {
      const b = el2("button", "btn2 " + (cls || "ghost"), s, label2);
      b.addEventListener("click", () => {
        fn();
      });
      return b;
    };
    const close = () => s.remove(), host = A.hostId === A.id;
    el2("h3", "", s, "Menu");
    if (A.status === "ready") item("Pause or resume the game", () => {
      send({ t: "b", b: "menu", d: 1 });
      send({ t: "b", b: "menu", d: 0 });
      close();
    });
    item("Change name and look", () => {
      close();
      showProfile(false);
    });
    item("Motion controls: " + (A.motion ? "on" : "off") + (sens.ok ? "" : " (no sensor seen yet)"), () => {
      A.motion = !A.motion;
      ls.set("hb_motion", A.motion ? "1" : "0");
      if (A.motion && needsPermission()) askPermission();
      if (A.motion) startSensors();
      if (A.lay) setLayout(A.lay.l, A.lay.o);
      openMenu();
    });
    if (A.status === "ready" && !host) item("Ask for control of the TV", () => {
      send({ t: "req" });
      toast("Asked the host");
      close();
    });
    if (host && A.roster) {
      el2("h3", "", s, "Players");
      A.roster.list.forEach((p) => {
        if (p.id === A.id || p.local) return;
        const r = el2("div", "prow", s);
        el2("span", "", r, esc2(p.n) + (p.on ? "" : " (away)"));
        const g = el2("button", "mini", r, "Make host");
        g.addEventListener("click", () => {
          send({ t: "give", to: p.id });
          close();
        });
        const k = el2("button", "mini red", r, "Remove");
        k.addEventListener("click", () => {
          send({ t: "kick", id: p.id });
        });
      });
      item("Room is " + (A.roster.lock ? "locked: nobody new can join" : "open: anyone with the code can join"), () => send({ t: "set", lock: !A.roster.lock }));
      item(A.roster.free ? "Everyone can choose games" : "Only the host chooses games", () => send({ t: "set", free: !A.roster.free }));
    }
    if (!A.app && /Android/i.test(navigator.userAgent) && A.room) item("Open in the Homebase Remote app", () => {
      send({ t: "bye" });
      A.stop = "app";
      location.href = "intent://join?room=" + A.room + "&id=" + A.id + "&n=" + encodeURIComponent(A.prof.n) + "&c=" + A.prof.c + "&f=" + A.prof.f + "#Intent;scheme=homebase;package=com.homebase.remote;S.browser_fallback_url=" + encodeURIComponent(location.href) + ";end";
    });
    item("Join a different TV", () => {
      close();
      A.stop = "user";
      send({ t: "bye" });
      if (A.conn) {
        try {
          A.conn.close();
        } catch (e) {
        }
        A.conn = null;
      }
      setStatus("idle");
      A.room = "";
      showCode();
    });
    el2("p", "ver", s, "Homebase Remote 3.2.0" + (sens.ok ? "  motion ok" : "  no motion"));
    item("Close", close, "");
  }
  function tick() {
    if (A.status === "ready") {
      send({ t: "hb", ts: Date.now(), rtt: A.rtt });
      if (Date.now() - A.lastEcho > 7e3) {
        if (A.conn) {
          try {
            A.conn.close();
          } catch (e) {
          }
          A.conn = null;
        }
        lost();
      }
      paintBar();
    }
  }
  function onVis() {
    if (document.hidden) send({ t: "away" });
    else {
      send({ t: "back" });
      try {
        if (navigator.wakeLock && A.woke) navigator.wakeLock.request("screen").catch(() => {
        });
      } catch (e) {
      }
      if (A.status !== "ready" && !A.stop) {
        A.backoff = 500;
        connect();
      }
    }
  }
  function checkUpdate() {
    try {
      const x = new XMLHttpRequest();
      x.open("GET", "version.json?x=" + Date.now(), true);
      x.onload = () => {
        try {
          const j = JSON.parse(x.responseText);
          if (j.b && j.b !== "mxgievij" && (!A.lay || A.lay.l === "nav" || A.lay.l === "wait")) location.replace(location.pathname + "?room=" + A.room + "&v=" + j.b);
        } catch (e) {
        }
      };
      x.send();
    } catch (e) {
    }
  }
  function boot() {
    const q = new URLSearchParams(location.search);
    A.room = (q.get("room") || ls.get("hb_last_room") || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4);
    A.id = ls.get("hb_id") || (q.get("id") || "").replace(/[^a-z0-9]/gi, "").slice(0, 30) || rid();
    ls.set("hb_id", A.id);
    try {
      A.prof = JSON.parse(ls.get("hb_prof") || "null");
    } catch (e) {
      A.prof = null;
    }
    if (!A.prof && q.get("n")) {
      A.prof = { n: String(q.get("n")).replace(/[<>]/g, "").slice(0, 12) || "Player", c: Math.max(0, Math.min(7, q.get("c") | 0)), f: Math.max(0, Math.min(7, q.get("f") | 0)) };
      ls.set("hb_prof", JSON.stringify(A.prof));
    }
    if (A.prof) A.color = A.prof.c;
    A.motion = ls.get("hb_motion") !== "0";
    buildShell();
    paintBar();
    if (!needsPermission()) startSensors();
    log2("load", { secure: window.isSecureContext, DM: "DeviceMotionEvent" in window, app: A.app, room: !!A.room, w: window.innerWidth, h: window.innerHeight, prof: !!A.prof, build: "mxgievij" });
    setTimeout(() => log2("motion", { ok: sens.ok, n: sens.events, rot: sens.hasRot, lin: sens.hasLin, g: sens.G.map((v) => +v.toFixed(1)) }, "mo"), 4e3);
    if (!A.prof) showProfile(true);
    else if (A.room.length !== 4) showCode();
    else connect();
    setInterval(tick, 1500);
    setInterval(checkUpdate, 9e4);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", () => send({ t: "away" }));
  }
  window.HBP = { A, send, sens, setLayout };
  boot();
})();
