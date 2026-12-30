package org.opentrafficmap.receiver

import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Bundle
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.res.ResourcesCompat
import org.opentrafficmap.receiver.databinding.ActivityAboutBinding

class AboutActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val binding = ActivityAboutBinding.inflate(layoutInflater)
        setContentView(binding.root)
        binding.toolbar.setNavigationOnClickListener { finish() }
        Abschnitte.einrichten(binding.abschnitte)
        for ((titel, text) in Erklaerung.alle) {
            binding.typen.addView(TextView(this).apply {
                setText(titel); typeface = ResourcesCompat.getFont(context, R.font.raleway_bold); textSize = 14f; fontFeatureSettings = "lnum"
            })
            binding.typen.addView(TextView(this).apply {
                setText(text); typeface = ResourcesCompat.getFont(context, R.font.raleway_regular); textSize = 14f; fontFeatureSettings = "lnum"
                setPadding(0, 0, 0, (10 * resources.displayMetrics.density).toInt())
            })
        }

        try {
            @Suppress("DEPRECATION")
            val info = packageManager.getPackageInfo(packageName, 0)
            val versionName = info.versionName ?: "?"
            val versionCode =
                if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.P)
                    info.longVersionCode.toInt()
                else @Suppress("DEPRECATION") info.versionCode
            binding.version.text = getString(R.string.about_version, versionName, versionCode)
        } catch (_: PackageManager.NameNotFoundException) {
            binding.version.text = ""
        }

        binding.btnGithub.setOnClickListener {
            try {
                startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(getString(R.string.github_url))))
            } catch (_: Exception) {}
        }
    }
}
