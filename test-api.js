const BASE_URL = 'http://localhost:3000/api';

async function testAPI() {
  console.log('🧪 开始测试API功能...\n');

  try {
    // 测试登录
    console.log('1. 测试登录...');
    const loginResponse = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'test',
        password: '123456'
      })
    });

    const loginData = await loginResponse.json();
    console.log('登录结果:', loginData.success ? '✅ 成功' : '❌ 失败');
    
    if (!loginData.success) {
      console.log('错误:', loginData.error);
      return;
    }

    const { user, token } = loginData;
    console.log('用户信息:', { id: user.id, name: user.name });

    // 测试历史记录查询
    console.log('\n2. 测试历史记录查询...');
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const historyResponse = await fetch(
      `${BASE_URL}/bodyfat/history?userId=${user.id}&startDate=${weekAgo.toISOString().split('T')[0]}&endDate=${today.toISOString().split('T')[0]}`
    );

    const historyData = await historyResponse.json();
    console.log('历史记录结果:', historyData.success ? '✅ 成功' : '❌ 失败');
    
    if (historyData.success) {
      console.log(`查询到 ${historyData.data.length} 条记录`);
    }

    console.log('\n🎉 API测试完成！');

  } catch (error) {
    console.error('❌ 测试失败:', error.message);
  }
}

testAPI(); 