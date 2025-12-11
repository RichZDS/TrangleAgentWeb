<template>
  <div class="chat-page">
    <div class="page-header">
      <div class="header-content">
        <div class="title-section">
          <h1 class="page-title">终端通讯 // CHAT</h1>
          <p class="page-subtitle">
            {{ roomTitle }}
          </p>
        </div>
        <div class="actions">
          <div class="room-meta" v-if="room">
            <div class="meta-item">
              <span class="label">房间号</span>
              <span class="value code">{{ room.roomCode || routeRoomCode }}</span>
            </div>
            <div class="meta-item">
              <span class="label">房主</span>
              <span class="value">{{ room.hostNickname || ('#' + room.hostId) }}</span>
            </div>
            <div class="meta-item">
              <span class="label">人数</span>
              <span class="value">
                {{ room.currentPlayers || 0 }}/{{ room.maxPlayers || 0 }}
              </span>
            </div>
          </div>
          <a-button type="default" class="back-btn" @click="goBack">
            返回大厅
          </a-button>
        </div>
      </div>
    </div>

    <div class="chat-layout">
      <div class="chat-sidebar">
        <div class="sidebar-card">
          <div class="sidebar-title">终端信息</div>
          <div class="sidebar-item">
            <div class="item-label">当前终端</div>
            <div class="item-value">
              {{ room?.roomName || room?.roomCode || routeRoomCode }}
            </div>
          </div>
          <div class="sidebar-item">
            <div class="item-label">剧本</div>
            <div class="item-value">
              {{ room?.scenarioName || '未设置' }}
            </div>
          </div>
          <div class="sidebar-item">
            <div class="item-label">本机代号</div>
            <div class="item-value accent">
              {{ currentUserId }}
            </div>
          </div>
          <div class="sidebar-item">
            <div class="item-label">连接状态</div>
            <div class="item-value">
              <span :class="['status-dot', connected ? 'online' : 'offline']"></span>
              <span>{{ connected ? '已接入' : '未连接' }}</span>
            </div>
          </div>
          <div class="sidebar-actions">
            <a-button
              type="primary"
              block
              class="connect-btn"
              :loading="connecting"
              :disabled="connected"
              @click="connect"
            >
              建立连接
            </a-button>
            <a-button
              danger
              block
              class="disconnect-btn"
              :disabled="!connected"
              @click="disconnect"
            >
              中断连接
            </a-button>
          </div>
        </div>
      </div>

      <div class="chat-main">
        <div class="chat-panel">
          <div class="chat-header">
            <div class="chat-title">实时通讯流</div>
            <div class="chat-sub">
              终端 {{ room?.roomCode || routeRoomCode }} 的通讯记录
            </div>
          </div>
          <div class="chat-body" ref="scrollRef">
            <div
              v-for="(msg, index) in messages"
              :key="index"
              :class="['chat-message', msg.self ? 'self' : 'other', msg.type === 'system' ? 'system' : '']"
            >
              <div class="meta-line" v-if="msg.type !== 'system'">
                <span class="user">
                  {{ msg.userId }}
                </span>
                <span class="time">
                  {{ msg.time }}
                </span>
              </div>
              <div class="meta-line system-meta" v-else>
                <span class="time">
                  {{ msg.time }}
                </span>
              </div>
              <div class="bubble">
                {{ msg.message }}
              </div>
            </div>
            <div v-if="messages.length === 0" class="empty-hint">
              尚无通讯记录，发送第一条消息以建立链路
            </div>
          </div>
          <div class="chat-input">
            <a-input-textarea
              v-model:value="inputText"
              :auto-size="{ minRows: 1, maxRows: 4 }"
              :disabled="!connected"
              :placeholder="connected ? '输入要发送的情报...' : '请先建立连接'"
              @pressEnter.exact.prevent="handleSend"
            />
            <a-button
              type="primary"
              class="send-btn"
              :disabled="!connected || !inputText.trim()"
              @click="handleSend"
            >
              发送
            </a-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { message as antdMessage } from 'ant-design-vue'
import { getRoomDetail } from '../api/room'

const route = useRoute()
const router = useRouter()

const routeRoomCode = computed(() => route.params.roomCode || route.query.roomCode || '')

const room = ref(null)
const messages = ref([])
const inputText = ref('')
const connected = ref(false)
const connecting = ref(false)
const currentUserId = ref('')
const socket = ref(null)
const scrollRef = ref(null)

const roomTitle = computed(() => {
  if (room.value?.roomName) {
    return room.value.roomName
  }
  if (room.value?.roomCode) {
    return `房间 ${room.value.roomCode}`
  }
  if (routeRoomCode.value) {
    return `房间 ${routeRoomCode.value}`
  }
  return '终端会话通道'
})

const formatTime = (d) => {
  const pad = (n) => (n < 10 ? `0${n}` : `${n}`)
  const h = pad(d.getHours())
  const m = pad(d.getMinutes())
  const s = pad(d.getSeconds())
  return `${h}:${m}:${s}`
}

const appendMessage = (raw) => {
  const time = formatTime(new Date())
  const isSelf = raw.userId === currentUserId.value
  const type = raw.type || 'message'

  messages.value.push({
    roomId: raw.roomId,
    userId: raw.userId,
    message: raw.message,
    type,
    self: isSelf,
    time
  })

  if (scrollRef.value) {
    requestAnimationFrame(() => {
      const el = scrollRef.value
      el.scrollTop = el.scrollHeight
    })
  }
}

const fetchRoom = async () => {
  if (!routeRoomCode.value) return
  try {
    const res = await getRoomDetail({ room_code: routeRoomCode.value })
    if (res.code && res.code !== 0) {
      return
    }
    const data = res.data || res
    room.value = data
  } catch (e) {
  }
}

const connect = () => {
  if (!routeRoomCode.value) {
    antdMessage.error('缺少房间号，无法建立连接')
    return
  }
  if (connected.value || connecting.value) return

  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
  const url = `${protocol}//${window.location.host}/ws/chat`

  connecting.value = true
  try {
    const ws = new WebSocket(url)
    socket.value = ws

    ws.onopen = () => {
      connected.value = true
      connecting.value = false
      appendMessage({
        roomId: routeRoomCode.value,
        userId: 'SYSTEM',
        message: '通讯链路已建立',
        type: 'system'
      })
      const joinMsg = {
        roomId: routeRoomCode.value,
        userId: currentUserId.value,
        message: `${currentUserId.value} 接入终端`,
        type: 'join'
      }
      ws.send(JSON.stringify(joinMsg))
    }

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        appendMessage(data)
      } catch (e) {
        appendMessage({
          roomId: routeRoomCode.value,
          userId: 'SYSTEM',
          message: event.data,
          type: 'system'
        })
      }
    }

    ws.onerror = () => {
      antdMessage.error('通讯发生异常')
    }

    ws.onclose = () => {
      connected.value = false
      connecting.value = false
      appendMessage({
        roomId: routeRoomCode.value,
        userId: 'SYSTEM',
        message: '连接已关闭',
        type: 'system'
      })
    }
  } catch (e) {
    connecting.value = false
    antdMessage.error('无法建立通讯连接')
  }
}

const disconnect = () => {
  if (!socket.value) return
  try {
    if (connected.value) {
      const leaveMsg = {
        roomId: routeRoomCode.value,
        userId: currentUserId.value,
        message: `${currentUserId.value} 离开终端`,
        type: 'leave'
      }
      socket.value.send(JSON.stringify(leaveMsg))
    }
  } catch (e) {
  }
  socket.value.close()
  socket.value = null
}

const handleSend = () => {
  if (!connected.value || !socket.value) {
    antdMessage.warning('尚未建立连接')
    return
  }
  const text = inputText.value.trim()
  if (!text) return
  const msg = {
    roomId: routeRoomCode.value,
    userId: currentUserId.value,
    message: text,
    type: 'message'
  }
  try {
    socket.value.send(JSON.stringify(msg))
    inputText.value = ''
  } catch (e) {
    antdMessage.error('发送失败')
  }
}

const goBack = () => {
  router.push({ name: 'rooms' })
}

onMounted(() => {
  const account = localStorage.getItem('ta_account')
  currentUserId.value = account || 'AGENT'
  fetchRoom()
  connect()
})

onBeforeUnmount(() => {
  disconnect()
})

watch(
  () => routeRoomCode.value,
  (val, oldVal) => {
    if (val && val !== oldVal) {
      messages.value = []
      fetchRoom()
      disconnect()
      connect()
    }
  }
)
</script>

<style scoped>
.chat-page {
  display: flex;
  flex-direction: column;
  height: calc(100vh - 140px);
  color: #e2e8f0;
}

.page-header {
  margin-bottom: 24px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.title-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.page-title {
  font-family: 'Roboto Mono', monospace;
  font-size: 24px;
  color: #e2e8f0;
  margin: 0;
  letter-spacing: 2px;
}

.page-subtitle {
  color: #64748b;
  margin: 0;
  font-size: 14px;
}

.actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.room-meta {
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: #9ca3af;
}

.meta-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.meta-item .label {
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 11px;
  color: #6b7280;
}

.meta-item .value {
  color: #e5e7eb;
}

.meta-item .value.code {
  font-family: 'Roboto Mono', monospace;
}

.back-btn {
  border-color: rgba(248, 113, 113, 0.4);
}

.chat-layout {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  gap: 20px;
  flex: 1;
  min-height: 0;
}

.chat-sidebar {
  min-height: 0;
}

.sidebar-card {
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(248, 113, 113, 0.35);
  border-radius: 10px;
  padding: 16px 16px 14px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sidebar-title {
  font-size: 13px;
  letter-spacing: 2px;
  color: #fecaca;
}

.sidebar-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px 0;
  border-top: 1px dashed rgba(248, 113, 113, 0.2);
}

.sidebar-item:first-of-type {
  border-top: none;
}

.item-label {
  font-size: 11px;
  color: #6b7280;
  text-transform: uppercase;
}

.item-value {
  font-size: 13px;
  color: #e5e7eb;
}

.item-value.accent {
  color: #f97373;
  font-family: 'Roboto Mono', monospace;
}

.status-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  margin-right: 6px;
}

.status-dot.online {
  background: #22c55e;
  box-shadow: 0 0 8px rgba(34, 197, 94, 0.6);
}

.status-dot.offline {
  background: #6b7280;
}

.sidebar-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
}

.connect-btn {
  background: linear-gradient(120deg, #d50000, #7f1d1d);
  border: none;
}

.disconnect-btn {
  border-color: rgba(248, 113, 113, 0.5);
}

.chat-main {
  min-height: 0;
}

.chat-panel {
  background: rgba(15, 23, 42, 0.9);
  border-radius: 10px;
  border: 1px solid rgba(148, 163, 184, 0.4);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.75);
  display: flex;
  flex-direction: column;
  height: 100%;
}

.chat-header {
  padding: 14px 18px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.3);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.chat-title {
  font-size: 13px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #e5e7eb;
}

.chat-sub {
  font-size: 12px;
  color: #9ca3af;
}

.chat-body {
  flex: 1;
  padding: 12px 16px;
  overflow-y: auto;
}

.chat-body::-webkit-scrollbar {
  width: 6px;
}

.chat-body::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 184, 0.6);
  border-radius: 3px;
}

.chat-message {
  max-width: 70%;
  margin-bottom: 10px;
}

.chat-message.other {
  align-self: flex-start;
}

.chat-message.self {
  align-self: flex-end;
}

.chat-message.system {
  align-self: center;
  max-width: 100%;
}

.meta-line {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #9ca3af;
  margin-bottom: 2px;
}

.system-meta {
  justify-content: center;
}

.bubble {
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 13px;
  line-height: 1.5;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.6);
}

.chat-message.self .bubble {
  background: radial-gradient(circle at 0% 0%, rgba(220, 38, 38, 0.4), rgba(15, 23, 42, 0.96));
  border-color: rgba(248, 113, 113, 0.8);
}

.chat-message.system .bubble {
  background: transparent;
  border: none;
  color: #9ca3af;
  font-size: 12px;
}

.empty-hint {
  text-align: center;
  margin-top: 40px;
  font-size: 12px;
  color: #6b7280;
}

.chat-input {
  padding: 10px 14px;
  border-top: 1px solid rgba(148, 163, 184, 0.3);
  display: flex;
  gap: 10px;
  align-items: flex-end;
}

.send-btn {
  min-width: 90px;
}

@media (max-width: 960px) {
  .chat-layout {
    grid-template-columns: 1fr;
  }

  .chat-sidebar {
    order: 2;
  }

  .chat-main {
    order: 1;
  }
}
</style>

