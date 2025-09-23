<template>
  <div class="bg-black min-h-screen flex flex-col items-center justify-center p-8">
    <div class="text-center mb-8">
      <h1 class="text-4xl font-bold text-white mb-4">Thông Tin Game</h1>
      <button 
        @click="$router.push('/')"
        class="bg-blue-500 text-black p-3 rounded font-bold hover:bg-blue-600 transition-colors"
      >
        Về Trang Chủ
      </button>
    </div>

    <div class="bg-gray-800 p-8 rounded-lg max-w-4xl w-full">
      <div class="grid md:grid-cols-2 gap-8">
        <div>
          <h2 class="text-2xl font-bold text-white mb-4"> Về Game</h2>
          <div class="text-gray-300 space-y-3">
            <p><strong class="text-white">Tên game:</strong> Math Challenge</p>
            <p><strong class="text-white">Thể loại:</strong> Game giáo dục, Toán học</p>
            <p><strong class="text-white">Mô tả:</strong> Game giúp rèn luyện khả năng tính toán nhanh với các phép toán cơ bản: cộng, trừ, nhân.</p>
            <p><strong class="text-white">Cách chơi:</strong></p>
            <ul class="list-disc list-inside ml-4 space-y-1">
              <li>Chọn kết quả đúng/sai của phép toán</li>
              <li>Trả lời đúng để tăng điểm và chuyển câu tiếp theo</li>
              <li>Trả lời sai sẽ kết thúc game</li>
              <li>Điểm số sẽ được lưu vào bảng xếp hạng</li>
            </ul>
          </div>
        </div>

        <div>
          <h2 class="text-2xl font-bold text-white mb-4"> Tác Giả</h2>
          <div class="text-gray-300 space-y-3">
            <p><strong class="text-white">Tên: Nhóm IT18.N9</strong> </p>
            <ul class="list-disc list-inside ml-4 space-y-1">
              <li>Dương Tiến Đạt</li>
              <li>Vũ Thị Liễu</li>
              <li>Nguyễn Duy Biên</li>
              <li>Bùi Long Cường</li>
              <li>Hà Thị Bích Diệp</li>
            </ul>
            <p><strong class="text-white">Công nghệ sử dụng:</strong></p>
            <ul class="list-disc list-inside ml-4 space-y-1">
              <li>Vue.js 3</li>
              <li>Vue Router</li>
              <li>Pinia (State Management)</li>
              <li>Tailwind CSS</li>
              <li>Vite</li>
            </ul>
            <p><strong class="text-white">Phiên bản:</strong> 1.0.0</p>
            <p><strong class="text-white">Ngày tạo:</strong> {{ new Date().toLocaleDateString('vi-VN') }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Component Info không cần logic phức tạp
</script>
