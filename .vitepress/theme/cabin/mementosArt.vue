<script setup lang="ts">
defineProps<{ art?: string }>()
</script>

<template>
  <svg
    viewBox="0 0 240 160"
    :preserveAspectRatio="art === 'panorama' ? 'none' : 'xMidYMid meet'"
    aria-hidden="true"
    stroke-linejoin="round"
    stroke-linecap="round"
  >
    <!-- 同一幅山水在绫本长卷上横向铺开，在舆图上则保留原比例。 -->
    <g v-if="['globe', 'panorama', 'college', 'museum', 'sunset'].includes(art || '')">
      <circle
        cx="177"
        cy="43"
        r="17"
        :fill="art === 'sunset' ? '#b96745' : '#cc936b'"
        opacity=".77"
      />
      <path
        fill="#a7aea0"
        opacity=".46"
        d="M0 65Q9 62 19 42L24 45 34 31 39 30 48 13 54 18 58 16 70 35 73 35 90 55 96 53 106 64 120 47 128 54 140 41 147 47 163 66 172 64 187 49 192 52 196 48 213 57 225 37 231 40 240 24V91H0Z"
      />
      <path
        fill="#809889"
        opacity=".53"
        d="M0 56L20 72 43 58 49 61 62 42 70 36 83 63 88 61 105 81Q116 76 129 65L147 79 168 74 190 82 206 60 214 66 227 57 240 66V108H0Z"
      />
      <path
        fill="#f2ead8"
        opacity=".8"
        d="M0 77Q35 67 85 77T183 79L129 81 173 86 122 90 157 93 71 97 0 85Z"
      />
      <path
        fill="#5b786a"
        opacity=".78"
        d="M0 48L19 67 26 64 39 79 51 84 54 81 77 94 97 93 110 101 0 109ZM240 50L230 66 224 64 204 87 198 85 182 94 179 92 162 100 149 101 136 106H240Z"
      />
      <path
        fill="#334d44"
        d="M0 80L9 82 18 94 37 100 43 105 57 106 76 112 102 115 59 118 26 116 0 120ZM240 93L234 85 229 86 225 81 219 93 213 91 206 102 188 106 211 107 240 105Z"
      />
      <path
        stroke="#87998b"
        fill="none"
        opacity=".85"
        d="M0 125H72M54 129H98M101 113H177M110 109H147M163 120H240M78 144H152M153 137H210M41 135H73M51 148H89"
      />
      <g
        fill="none"
        stroke="#344e46"
      >
        <path d="M12 82V45M5 57L12 50 19 57M2 68L12 55 23 68M18 86L27 58 33 85M214 102L216 79 222 99M228 96L232 58 235 95" />
        <path d="M114 32Q118 31 120 35 122 30 126 30M94 41Q98 41 100 44 102 39 106 39M109 50Q112 50 114 53 116 49 119 49" />
      </g>
      <g v-if="art !== 'panorama'">
        <path
          fill="#e2d4b8"
          stroke="#5d4c38"
          d="M28 103V90H60V105ZM45 89V75H80V89H66V103H57V89Z"
        />
        <path
          fill="#384c44"
          d="M21 88Q29 88 35 78L52 79Q58 87 67 88L64 91H24ZM37 73Q47 75 55 65H69Q73 75 88 73L83 77H41Z"
        />
        <path
          stroke="#42382b"
          stroke-width="2"
          d="M36 94V101M41 94V101M53 80V85M61 80V85M70 80V85M66 103L100 111"
        />
        <path
          fill="#714a32"
          d="M112 130Q122 133 146 128L141 133H117Z"
        />
        <path
          fill="none"
          stroke="#493725"
          d="M119 130Q125 115 135 131M141 131L149 119M144 124L144 129M143 122H146"
        />
        <path
          fill="#36564b"
          d="M0 126Q13 123 26 136L41 136 51 145 77 150 89 157 105 160H0ZM240 107L225 120 216 120 191 136 173 138 167 144 133 153 126 160H240Z"
        />
      </g>
      <g
        v-if="art === 'globe'"
        fill="none"
        stroke="#994633"
        stroke-width="1.7"
      >
        <path
          d="M53 86Q111 70 144 91T197 81Q208 75 199 56"
          stroke-dasharray="3 5"
        />
        <circle
          cx="53"
          cy="86"
          r="5"
        /><circle
          cx="199"
          cy="56"
          r="5"
        />
      </g>
    </g>
    <g
      v-else-if="art === 'branch'"
      fill="#36564b"
    >
      <path d="M238 154Q207 95 161 76 124 59 96 27 131 59 165 72 210 89 240 141ZM172 77Q138 53 96 69L48 76Q105 67 138 74ZM195 90Q179 36 119 13 171 36 188 91Z" />
      <path d="M154 71Q97 66 70 123 95 94 154 71M112 67Q78 56 33 100 62 82 112 67M76 71Q39 65 21 81L76 71M89 71Q71 36 21 31 56 38 89 71M174 51Q147 16 106 20 141 26 174 51M186 67Q158 43 118 44 161 60 186 67M189 82Q193 49 161 8 194 29 189 82M207 107Q184 81 123 112 177 97 207 107" />
    </g>
    <g
      v-else-if="art === 'cup'"
      transform="rotate(-8,120,80)"
    >
      <path
        fill="#92644c"
        d="M80 10H160L119 81 90 64Z"
      /><path
        fill="#355748"
        d="M80 10H110L148 69 121 77Z"
      />
      <circle
        cx="120"
        cy="96"
        r="51"
        fill="#8e673b"
      /><circle
        cx="120"
        cy="94"
        r="47"
        fill="#dbb77e"
      />
      <circle
        cx="120"
        cy="94"
        r="40"
        stroke="#8e673b"
        fill="none"
      />
      <path
        d="M120 123Q117 87 143 73M124 105Q127 80 101 68 101 92 124 105M120 121Q130 101 153 96 146 117 120 121M119 121Q115 107 89 99 97 117 119 121"
        fill="#82613e"
      />
    </g>
    <g
      v-else
      stroke="#372a21"
      stroke-width="2"
    >
      <ellipse
        cx="121"
        cy="139"
        rx="85"
        ry="10"
        fill="#160f0c"
        stroke="none"
        opacity=".32"
      />
      <g v-if="art === 'pot'">
        <path
          fill="none"
          stroke="#673a2c"
          stroke-width="16"
          d="M162 78C217 24 233 115 164 119"
        />
        <path
          fill="none"
          stroke="#b77454"
          stroke-width="5"
          d="M162 74C216 24 229 111 164 114"
        />
        <path
          fill="#a75e3f"
          d="M86 62Q30 84 71 128Q83 139 121 139Q172 140 183 115Q198 78 150 62Z"
        />
        <path
          fill="#79402e"
          stroke="none"
          d="M63 111Q83 121 126 117Q178 114 178 82Q210 139 119 138Q78 137 63 111"
        />
        <path
          fill="#a75e3f"
          d="M72 86Q45 80 34 58H16Q25 70 33 96Q42 116 67 117"
        />
        <path
          fill="#b36d4f"
          d="M71 66Q109 39 166 62L164 67Q134 70 71 66Z"
        />
        <ellipse
          cx="117"
          cy="49"
          rx="12"
          ry="6"
          fill="#b77550"
        />
        <path
          stroke="#e7b78a"
          fill="none"
          stroke-width="3"
          d="M36 73Q43 89 59 91M83 83Q95 76 106 76M88 61L101 58"
        />
      </g>
      <g v-else-if="art === 'gaiwan'">
        <path
          fill="#abc0b1"
          d="M39 116Q120 97 201 116Q180 137 120 137T39 116"
        />
        <ellipse
          cx="120"
          cy="116"
          rx="81"
          ry="9"
          fill="#ecdfc2"
        />
        <path
          fill="#91afa6"
          d="M40 60Q55 67 63 89T93 114V120Q112 126 147 120V114Q169 103 177 81L200 60Z"
        />
        <path
          fill="#d5dec6"
          stroke="none"
          d="M50 65Q74 121 122 114Q160 109 173 62Z"
        />
        <path
          fill="#c0d0b9"
          d="M41 61Q120 36 199 61Q120 72 41 61ZM62 56Q116 19 178 56Q120 64 62 56Z"
        />
        <path
          fill="#cfddc5"
          d="M101 23H139L132 39Q121 44 108 39Z"
        /><ellipse
          cx="120"
          cy="23"
          rx="19"
          ry="4"
          fill="#879e92"
        />
        <path
          stroke="#58756c"
          d="M67 87Q126 98 173 86M66 82Q121 92 175 82"
          fill="none"
        />
      </g>
      <g v-else-if="art === 'caddy'">
        <path
          fill="#738b74"
          d="M79 43Q57 50 63 78L69 127C72 144 169 144 171 127L177 78Q183 50 161 43Z"
        />
        <path
          fill="#95a98b"
          stroke="none"
          d="M73 64Q72 50 98 46H141L148 128Q92 136 79 125Z"
        />
        <path
          fill="#926140"
          d="M74 24Q124 15 166 24V44Q128 53 74 44Z"
        /><ellipse
          cx="120"
          cy="24"
          rx="46"
          ry="5"
          fill="#bc9564"
        />
        <path
          fill="#e7d8b8"
          stroke="#c5a771"
          d="M105 61H135V120H105Z"
        />
        <path
          d="M123 71Q105 79 119 93Q138 89 123 71M119 85V103"
          fill="#455844"
          stroke="#455844"
        />
        <path
          fill="#994633"
          stroke="none"
          d="M116 106H124V114H116Z"
        />
      </g>
      <g
        v-else-if="art === 'type'"
        transform="rotate(-8,120,80)"
      >
        <path
          fill="#ead9b6"
          d="M49 32H192V137H49Z"
        /><path
          fill="#38514c"
          d="M49 20H192V128H49Z"
        />
        <path
          fill="#eae1ca"
          d="M141 29H179V111H141Z"
        /><path
          d="M62 20V128M48 30H63M48 65H63M48 93H63M48 120H63"
          stroke="#d7c8a9"
          stroke-width="3"
        />
        <text
          x="160"
          y="60"
          text-anchor="middle"
          stroke="none"
          font-size="26"
          fill="#483f32"
        >稚<tspan
          x="160"
          dy="31"
        >笔</tspan></text>
      </g>
      <g v-else-if="art === 'map'">
        <path
          fill="#cfb789"
          d="M30 43L89 23L150 43L209 23V114L150 134L89 114L30 134Z"
        />
        <path
          fill="#efe4c8"
          d="M89 23L150 43V134L89 114Z"
        />
        <path
          fill="none"
          stroke="#607e71"
          stroke-width="5"
          d="M45 95Q71 33 120 84T193 59"
        />
        <path
          d="M38 61L57 49 73 52 89 40 121 63M116 115L142 102 163 115 195 99"
          fill="none"
          stroke="#896b44"
        />
        <circle
          cx="71"
          cy="61"
          r="8"
          fill="#a14d37"
        />
      </g>
      <g
        v-else
        transform="rotate(7,120,80)"
      >
        <path
          fill="#e3d2ac"
          d="M32 36H208V130H32Z"
        />
        <path
          fill="#f5ebd2"
          stroke="#ac8d60"
          d="M33 37L119 95L207 37Z"
        />
        <path
          fill="none"
          stroke="#ae8d5f"
          d="M33 129L97 81M147 81L207 129"
        />
        <path
          stroke="#823e2b"
          fill="#a34f3c"
          d="M106 80H134V106H106Z"
        />
        <path
          stroke="#eddcbc"
          d="M110 84H120V102H110V95H115M124 84H130V95H124V102H130"
          fill="none"
        />
      </g>
    </g>
  </svg>
</template>
