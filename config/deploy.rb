lock "~> 3.20.1"

set :application, "numerical_analysis"
set :repo_url, "git@github.com:jedaeroweb/numerical_analysis_web.git"
set :branch, "main"

# nginx는 이 아래의 current/dist를 보여 준다 (config/nginx/na.jedaeroweb.co.kr.conf).
set :deploy_to, "/home/deploy/numerical_analysis"
set :keep_releases, 5

set :default_env, {
  PATH: "/home/deploy/.nvm/versions/node/v22.23.1/bin:$PATH"
}

namespace :deploy do
  # current를 바꾸기 전에 빌드하므로, 빌드가 실패하면 기존 사이트가 그대로 유지된다.
  after :updated, :build do
    on roles(:web) do
      within release_path do
        execute :npm, "ci --include=dev --no-audit --no-fund"
        execute :npm, "run build"
        # SITE_URL이 빠진 채로 배포되지 않도록 확인한다.
        execute :test, "-f dist/index.html -a -f dist/sitemap.xml"
        # 정적 파일만 있으면 되므로 릴리스마다 쌓이지 않게 지운다.
        execute :rm, "-rf node_modules"
      end
    end
  end

  # 배포가 끝날 때마다 실행되고, cap production deploy:refresh_sitemap 으로 따로 실행할 수도 있다.
  desc 'Refresh sitemap'
  task :refresh_sitemap do
    on roles(:web) do
      within release_path do
        execute :npm, "run sitemap"
      end
    end
  end

  after :finishing, "deploy:refresh_sitemap"
end
